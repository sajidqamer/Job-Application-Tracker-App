/**
 * Dashboard greeting — Stage 6, roadmap Phase 6.1 (requirements D7).
 *
 * Pure time-of-day bucket: the screen composes it with the signed-in
 * user's first name. `today` is a parameter so the result is
 * deterministic in verification.
 */

export type GreetingBucket = "morning" | "afternoon" | "evening";

/** The greeting text for the time of day ("Good morning", …). */
export function getGreeting(today: Date): string {
  const hour = today.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

/** First given name from a display name ("Alex Rivera" → "Alex"). */
export function firstNameOf(fullName: string): string {
  return fullName.trim().split(/\s+/)[0] ?? "";
}
