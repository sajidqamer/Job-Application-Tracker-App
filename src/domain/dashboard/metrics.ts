/**
 * Dashboard metrics — Stage 6, roadmap Phase 6.1 groundwork.
 *
 * Pure derivation from application records (mission.md: dashboard metrics
 * are always derived from application records, never hardcoded).
 */
import type { Application } from "@/types";

/** Metric totals shown on the dashboard metric cards. */
export interface DashboardMetrics {
  /** All applications regardless of status. */
  total: number;
  /** Status `applied`. */
  applied: number;
  /** Status `interview`. */
  interview: number;
  /** Status `offer`. */
  offer: number;
  /** Status `rejected`. */
  rejected: number;
}

/**
 * Count applications by status from the given records.
 * Pure: no imports beyond `@/types`, no side effects.
 */
export function computeDashboardMetrics(applications: Application[]): DashboardMetrics {
  const metrics: DashboardMetrics = {
    total: applications.length,
    applied: 0,
    interview: 0,
    offer: 0,
    rejected: 0,
  };

  for (const application of applications) {
    metrics[application.status] += 1;
  }

  return metrics;
}
