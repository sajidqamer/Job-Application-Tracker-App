/**
 * Dashboard domain barrel — per-domain re-export point (Stage 5 D1).
 */
export { computeDashboardMetrics, type DashboardMetrics } from "./metrics";
export { buildActivitySeries, type ActivityBucket, type ActivityPeriod } from "./activity";
export { getGreeting, firstNameOf, type GreetingBucket } from "./greeting";
