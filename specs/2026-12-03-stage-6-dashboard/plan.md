# Stage 6 — Dashboard: Implementation Plan

> Ordered task groups. Each group ends with its verification run before the commit
> (`npx tsc --noEmit`, `npx expo lint`, `npx prettier --check .`).
> Commit prefix: `feat(6.1):`, `feat(6.2):`, `docs(6.x):`.

## Group 1 — Dashboard domain logic (Phase 6.1 groundwork)

Foundation for both phases; no UI yet.

1. Create `src/domain/dashboard/metrics.ts` — `computeDashboardMetrics(applications: Application[])` returning `{ total, applied, interview, offer, rejected }` (pure, no imports beyond `@/types`).
2. Create `src/domain/dashboard/activity.ts` — `buildActivitySeries(applications, period: "7d" | "30d", today: Date)` returning dated buckets (count per day within the window). Accept an injectable `today` so the series is deterministic.
3. Create `src/domain/dashboard/index.ts` barrel (per-domain re-export point per Stage 5 D1).

**Verify:** typecheck/lint/format clean; metrics verified by inspection against the 14-application fixture spread.

## Group 2 — Dashboard feature hooks (Phase 6.1 groundwork)

4. Create `src/features/dashboard/use-dashboard-data.ts`:
   - Loads applications via `ApplicationRepository.getAll()` and the profile via `ProfileRepository.getProfile()`.
   - Computes metrics with Group 1 functions (`useMemo`).
   - Exposes `recentApplications` (most recent N, D4) and a `refresh()` used by Phase 6.2 verification.
5. Create `src/features/dashboard/use-activity-series.ts` — wraps `buildActivitySeries` over the loaded applications + selected period (`"7d" | "30d"` state lives here or in the screen; hook owns the series shape).
6. Barrel `src/features/dashboard/index.ts`.

**Verify:** typecheck/lint/format clean. No screen imports yet.

## Group 3 — Dashboard layout and metrics (Phase 6.1)

7. Replace `(tabs)/home.tsx` placeholder content with the dashboard, inside the existing `Screen` container (scrollable):
   - **Header row**: time-of-day greeting (D7) + first name from `useMockSession()`, `Avatar` (profile fixture, initials fallback), notification `Bell` icon in an icon button (decorative; route to nothing in Part A).
   - **Metric cards row**: four `MetricCard`s (lavender/green/purple/red tints per reference) bound to the computed metrics — values must come from `computeDashboardMetrics`, never literals.
   - **Recent applications**: `SectionHeading` + `ApplicationCard` list driven by `recentApplications`; each card navigates to `/applications/[id]`; `View All` routes to the Applications tab.
   - **Add-application action**: full-width primary `Button` (reference's bottom bar) → `router.push("/applications/add")` modal.
   - **Empty state**: when `total === 0`, render `EmptyState` with an add-application CTA instead of the lists.
8. Keep everything token-styled (`@/theme` only); no new shared components unless a gap appears (justify any addition against Stage 2's inventory first).

**Verify:** typecheck/lint/format clean; route walk `/home` HTTP 200; per-route bundle grep proves `computeDashboardMetrics` (not literals) render the metric values; Android entry bundle compiles. Commit `feat(6.1):`.

## Group 4 — Activity chart (Phase 6.2, part 1)

9. Install `react-native-gifted-charts` via `npx expo install` (D2 — the stage's only new dependency; record in progress.md).
10. Create `src/features/dashboard/activity-chart.tsx` (or `src/components/ui/` only if genuinely generic — default: feature-local):
    - Bar chart of applications-per-day for the selected period, purple accent per reference; token-only colors/typography.
    - 7-day / 30-day toggle as pill chips (`controlHeight.chip`, `colors.primary` active state).
    - Data from `useActivitySeries`; empty window renders a designed empty/zero state, not a blank chart.

**Verify:** typecheck/lint/format clean; `/home` renders with the chart in the graph (per-route bundle grep); `expo-doctor` run after the install.

## Group 5 — Data integration and mutation responsiveness (Phase 6.2, part 2)

11. Wire the whole screen to the repositories through the Group 2 hooks: loading state (`Skeleton` for metric cards / list) while the initial read resolves; error path via `ErrorState` with retry.
12. Prove "recent applications update after mutations": temporary dev-only exercise (same pattern as Stage 5's smoke) that creates an application via the mock repository, calls `refresh()`, and asserts the new record appears in recent applications + metrics increment; **delete or update a status** and re-assert. Remove the exercise code after the run.
13. Verify the 7/30-day toggle actually recomputes the series from fixture dates (Nov 26–Dec 3 cluster visible in the 7-day window; older applications appear in the 30-day view).

**Verify:** typecheck/lint/format clean; smoke exercise assertions pass; commit `feat(6.2):`.

## Group 6 — Stage closeout (verification + documentation)

14. Full gate: typecheck, lint, format, backend-artifact grep (no Neon/Better Auth/Drizzle references), mock-data-import grep (no `src/app|components` file imports `@/lib/mock/data/*`), DoD-6/7 diff check (`master...HEAD`: only the D2 package touches `package.json`; no unrelated screens in the diff).
15. Boot verification: web render + Android entry bundle compile; route walk of `/home` (+ unaffected tabs stay 200).
16. Update `specs/progress.md`: Stage 6 → Completed (only if all gates pass), §5 tracker, §6 closeout entry, §7 decisions D1–D7, §11 summary. Commit `docs(6.x):`.

**Merge:** only after Group 6's gate passes (per the project workflow: Implement → Verify → Commit → Stage Review).
