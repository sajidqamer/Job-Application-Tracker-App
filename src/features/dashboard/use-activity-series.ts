/**
 * Activity series hook — Stage 6, roadmap Phase 6.2 groundwork (plan Group 2).
 *
 * Wraps `buildActivitySeries` over the loaded applications and the selected
 * period. The 7/30-day period state lives here; the toggle in the screen
 * just writes it. `today` is injectable so the series is deterministic.
 */
import { useMemo, useState } from "react";

import { buildActivitySeries, type ActivityBucket, type ActivityPeriod } from "@/domain/dashboard";
import type { Application } from "@/types";

export interface ActivitySeries {
  /** Dated buckets (count per day), oldest first. */
  series: ActivityBucket[];
  /** Currently selected window. */
  period: ActivityPeriod;
  /** Switches the window; the series recomputes from the same applications. */
  setPeriod: (period: ActivityPeriod) => void;
}

/**
 * @param applications loaded application records (from `useDashboardData`).
 * @param today injectable so the window is deterministic in verification.
 */
export function useActivitySeries(
  applications: Application[],
  today: Date = new Date(),
): ActivitySeries {
  const [period, setPeriod] = useState<ActivityPeriod>("7d");

  const series = useMemo(
    () => buildActivitySeries(applications, period, today),
    [applications, period, today],
  );

  return { series, period, setPeriod };
}
