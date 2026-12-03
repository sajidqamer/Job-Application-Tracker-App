/**
 * Dashboard activity series — Stage 6, roadmap Phase 6.2 groundwork.
 *
 * Builds per-day application counts over a trailing window. `today` is
 * injectable so the series is deterministic regardless of wall-clock time.
 */
import type { Application } from "@/types";

/** Supported activity window lengths. */
export type ActivityPeriod = "7d" | "30d";

/** One dated bucket in the activity series. */
export interface ActivityBucket {
  /** ISO-8601 date (yyyy-mm-dd) the bucket represents. */
  date: string;
  /** Applications applied on that date within the window. */
  count: number;
}

const PERIOD_DAYS: Record<ActivityPeriod, number> = {
  "7d": 7,
  "30d": 30,
};

/** Local-time midnight of the given date (avoids UTC off-by-one buckets). */
function startOfDay(date: Date): Date {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

/** Local-time ISO date key (yyyy-mm-dd). */
function toDateKey(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Build dated buckets (count per day) for the trailing `period` ending at
 * `today`, oldest first. Days with no applications get count 0 so the
 * chart renders a continuous axis.
 *
 * Pure: no imports beyond `@/types`, no side effects.
 */
export function buildActivitySeries(
  applications: Application[],
  period: ActivityPeriod,
  today: Date,
): ActivityBucket[] {
  const days = PERIOD_DAYS[period];
  const end = startOfDay(today);
  const start = new Date(end);
  start.setDate(start.getDate() - (days - 1));

  const counts = new Map<string, number>();
  for (let i = 0; i < days; i += 1) {
    const day = new Date(start);
    day.setDate(day.getDate() + i);
    counts.set(toDateKey(day), 0);
  }

  for (const application of applications) {
    const key = toDateKey(startOfDay(new Date(application.appliedAt)));
    const count = counts.get(key);
    if (count !== undefined) {
      counts.set(key, count + 1);
    }
  }

  return Array.from(counts, ([date, count]) => ({ date, count }));
}
