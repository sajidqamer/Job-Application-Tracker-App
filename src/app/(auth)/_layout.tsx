import { Stack } from "expo-router";

/**
 * Authentication route group (Stage 3, Phase 3.1).
 *
 * Owns the Stack navigation for the auth screens. Visual content and
 * real navigation behavior (mock session) arrive in Stage 4 — see
 * specs/roadmap.md Stage 4. No `index.tsx` in this group: the root `/`
 * route is owned by `src/app/index.tsx` (progress.md §7 constraint).
 */
export default function AuthLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
