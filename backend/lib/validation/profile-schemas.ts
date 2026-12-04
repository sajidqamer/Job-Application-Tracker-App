/**
 * Profile read contract — Stage 8 Phase 8.2c.
 *
 * Phase 9.1's profile GET returns this shape — the domain UserProfile
 * (tech-stack §6), not the raw row: the profile's storage `avatar_key`
 * (profiles table, plan Group 4) is mapped server-side to a credential-free
 * `avatarUrl` in Phase 9.3 and the key never leaves the server
 * (tech-stack §11.1). The profile repository is read-only (Stage 5 D4), so
 * there is no update contract yet — one is added when a UI feature needs it.
 *
 * Enum sync: src/types has no runtime array for the theme values (the only
 * deliberate literal duplication in this layer); the `satisfies` keeps it
 * checked against the domain union at typecheck time.
 */

import { z } from "zod";

import type { UserProfile } from "../../../src/types/profile";

const THEME_VALUES = ["light", "dark", "system"] as const satisfies readonly UserProfile["theme"][];

export const profileResponseSchema = z.object({
  id: z.string(),
  fullName: z.string(),
  email: z.email(),
  avatarUrl: z.string().optional(),
  theme: z.enum(THEME_VALUES),
  dateFormat: z.string(),
});

export type ProfileResponse = z.infer<typeof profileResponseSchema>;
