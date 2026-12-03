# Stage 6 — Dashboard: Requirements & Context

> Stage: 6 (Part A — UI-First Development) · Date: 2026-12-03 · Branch: `feature/stage-6-dashboard`
>
> Roadmap reference: `specs/roadmap.md` Stage 6 (Phases 6.1, 6.2) · Visual reference: `design/job app tracker reference.png` (first screen)

## 1. Scope

Build the Home dashboard tab as the first real screen of Part A, wired to the Stage 5 mock repositories:

- **Phase 6.1 — Dashboard layout and metrics**: header (greeting, user name, avatar, notification icon), four metric cards (total / applied / interview / offer) **derived from application records, never hardcoded**, recent applications list (company logo, job title, status badge), add-application action routing to `/applications/add`.
- **Phase 6.2 — Activity chart and data integration**: application activity chart with 7-day / 30-day period filters, all dashboard components connected to mock repository data, recent applications updating after mutations.

## 2. In / Out of Scope

**In scope**

- `(tabs)/home.tsx` becomes the real dashboard (replaces the Stage 3 placeholder).
- `src/features/dashboard/` hooks (business logic out of presentation components per tech-stack §1).
- A dashboard domain module under `src/domain/dashboard/` for derived calculations (metrics, chart series).
- Activity chart with 7-day/30-day toggle.
- Greeting derived from the time of day + the signed-in mock user's name.
- Empty state when there are no applications at all (reuses Stage 2 `EmptyState`).

**Out of scope**

- Notification center / badge counts — the notification icon is decorative in Part A (no notifications feature exists in the roadmap).
- Any add-application form work (Stage 7.2); the action only routes to the existing placeholder.
- Any status change / mutation UI (Stage 7.3) — dashboard is read-only.
- Edit application, search/filters/sort UI (Stage 7).
- Profile editing (Stage 9); avatar comes from the profile fixture via the profile repository.
- Dark mode, realtime, AI, backend of any kind (Part B hard boundary).

## 3. Dependencies

### On completed stages (all satisfied)

| Dependency                                                                                                                                                                                                                    | Source  | Status |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------ |
| Design tokens (`@/theme`)                                                                                                                                                                                                     | Stage 1 | ✅     |
| `MetricCard`, `ApplicationCard`, `StatusBadge`, `Avatar`, `EmptyState`, `Icon`/`IconWrapper`, `Button`, `Skeleton`, `SectionHeading`                                                                                          | Stage 2 | ✅     |
| `Screen` container, tab shell, `/applications/add` modal route                                                                                                                                                                | Stage 3 | ✅     |
| Mock session (`useMockSession`) for the user's name                                                                                                                                                                           | Stage 4 | ✅     |
| `ApplicationRepository` (getAll, filterByStatus, sortBy), `ProfileRepository` (getProfile); fixtures with a ~9-week `appliedAt` spread incl. 5 applications in the Nov 26–Dec 3 window "for the Stage 6 activity-chart shape" | Stage 5 | ✅     |

### Phase-to-phase dependencies within Stage 6

```
6.1 layout + metrics  ←  depends on Stage 5 repos + Stage 2/3 components (nothing new)
6.2 chart + integration ← depends on 6.1 (header/metrics/list exist) and on the
                          chart library decision (D2) + new repository call patterns
```

6.2 is the only phase with a possible new dependency (`react-native-gifted-charts`, installed via `npx expo install` per AGENTS.md). 6.1 introduces zero new dependencies.

## 4. Key Decisions

Recorded for `specs/progress.md` §7; rationale in plan.md task groups.

- **D1 — Data access via feature hooks only.** `(tabs)/home.tsx` imports `useDashboardData()` from `src/features/dashboard/`; the hook consumes repository interfaces (`@/repositories`). No screen or component imports `@/lib/mock/data/*` (continues the Stage 5 gate).
- **D2 — Chart implementation: React Native Gifted Charts.** tech-stack §2.1 names it explicitly; `react-native-svg` is already installed (Stage 2). Install `react-native-gifted-charts` via `npx expo install` (the stage's only new dependency).
- **D3 — Metrics derived in `src/domain/dashboard/`.** Pure functions `computeDashboardMetrics(applications)` and `buildActivitySeries(applications, period)`; hooks call them. Unit-testable, reusable by Part B, and guarantees the "never hardcoded" rule structurally.
- **D4 — "Recent applications" = the N most recent by `appliedAt`** (reuses `sortBy("most_recent")` semantics; N fixed in the feature hook, e.g. 5), not a separate repository method — avoids growing the Stage 5 interface surface Part B must reimplement.
- **D5 — Activity series counts applications by `appliedAt` date** within the selected window (7/30 days ending today), including status changes implicitly (an application is counted on the day it was applied). Chart is the first screen in the reference design (purple bars on lavender).
- **D6 — Refresh strategy: TanStack Query is NOT introduced yet.** Stage 6 connects to the mock repositories with simple `useEffect` + state refresh (or a lightweight hook-local refetch); TanStack Query enters with Part B's network layer per tech-stack §4 ("TanStack Query should manage asynchronous data"). Roadmap 6.2's "recent applications update after mutations" is satisfied because Stage 7 mutations will re-run the hooks; for Stage 6 verification, mutations are exercised via the dev-only reset/reload.
- **D7 — Greeting: time-of-day bucket** (morning/afternoon/evening) + first name from the mock session; avatar from the profile fixture (initials fallback per Stage 2 `Avatar`).

## 5. Constraints (from roadmap / CLAUDE.md / DoD)

1. Metrics must be computed from application records — grep/inspection must show no literal counts in the screen.
2. No backend dependencies (Part A boundary); backend-artifact grep must stay green.
3. No unrelated screens modified — the branch diff touches `(tabs)/home.tsx`, `src/features/dashboard/`, `src/domain/dashboard/`, and (only if needed) the `(dev)` showcase; other tabs and detail routes untouched.
4. Token discipline — no design values outside `src/theme/`.
5. One commit per phase on the feature branch; update `specs/progress.md` after each completed phase.
6. New dependency only via `npx expo install`, only D2's package.
7. Keep the app runnable throughout; typecheck + lint + format must pass at each phase gate.
