# Stage 6 — Dashboard: Validation & Merge Gate

> Every item must pass before the branch merges to `master`. Evidence recorded in
> `specs/progress.md` §6 (Stage 6 closeout entry).

## 1. Acceptance criteria (roadmap Stage 6)

### Phase 6.1 — Layout and metrics

| #     | Criterion                                                                                         | Evidence                                                                                                                                                |
| ----- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 6.1.1 | Header shows greeting, user name, avatar, notification icon                                       | `/home` renders; screenshot/inspection on web render                                                                                                    |
| 6.1.2 | Metric cards show total / applied / interview / offer counts **derived from application records** | Per-route bundle grep: `computeDashboardMetrics` present; no literal counts in `(tabs)/home.tsx`; values match the 14-application fixture by hand-check |
| 6.1.3 | Recent applications list shows company logo, job title, status badge                              | Rendered via `ApplicationCard`; fixture companies resolve to logo/initials                                                                              |
| 6.1.4 | Add-application action navigates to the add-application route                                     | Tap-through verified on web render; `/applications/add` modal opens                                                                                     |
| 6.1.5 | Recent application cards navigate to their detail route                                           | Tap-through on web render                                                                                                                               |

### Phase 6.2 — Activity chart and data integration

| #     | Criterion                                                                              | Evidence                                                                                                                                                        |
| ----- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 6.2.1 | Activity chart renders with 7-day and 30-day period filters                            | Toggle switches series; 7-day window shows the Nov 26–Dec 3 fixture cluster, 30-day shows the older spread                                                      |
| 6.2.2 | All dashboard components connected to mock repository data (no direct fixture imports) | Grep: no `src/app/**` or `src/components/**` file imports `@/lib/mock/data/*`; screen consumes `useDashboardData`                                               |
| 6.2.3 | Recent applications update after mutations                                             | Dev-only smoke exercise: create → appears in recent list + metrics increment; delete/status-update → list and metrics recompute; exercise removed before commit |

## 2. Definition of Done gate (roadmap §3)

- [ ] Feature works (6.1 + 6.2 criteria above).
- [ ] Existing completed features still work — route walk: `/`, `/sign-in`, `/home`, `/applications`, `/companies`, `/profile`, `/components`, `/navigation` all HTTP 200; unrelated screens absent from `master...HEAD` diff.
- [ ] TypeScript passes — `npx tsc --noEmit` clean.
- [ ] Lint passes — `npx expo lint` clean.
- [ ] Format passes — `npx prettier --check .` clean.
- [ ] Validation/error states handled — loading (`Skeleton`), error (`ErrorState` + retry), empty (no applications → `EmptyState`; empty chart window designed, not blank).
- [ ] No unnecessary dependencies — `master...HEAD` touches `package.json` only for `react-native-gifted-charts` (+ its transitive requirement, if any, installed via `npx expo install`).
- [ ] No unrelated screens modified — diff limited to `(tabs)/home.tsx`, `src/features/dashboard/`, `src/domain/dashboard/`, planning package, `specs/progress.md`, (optional) `(dev)` showcase.
- [ ] Follows the project constitution — repository-pattern data flow (Screen → feature hook → repository interface → mock repository), metrics derived not hardcoded, token-only styling.
- [ ] Reviewed before the next phase — stage review against this file.

## 3. Hard-boundary checks (Part A)

- [ ] Backend-artifact grep: no Neon / Better Auth / Drizzle / fetch-to-API code introduced (doc-comment mentions of the Part B swap are acceptable).
- [ ] No new dependency beyond D2's chart package.
- [ ] Mock data remains isolated from UI (`src/lib/mock/data/` imported only by `src/repositories/mock/`).

## 4. Deferred to later stages (not Stage 6 failures)

- Interactive tap/scroll QA on a physical device or emulator — falls to Stage 11 QA (established D6 fallback; environment has no emulator attached).
- Visual pixel-fidelity pass against the reference image — Stage 11.
- TanStack Query adoption — Part B (requirements.md D6).
- Notification behavior — no notifications feature exists in scope.
- Real mutation flows from the dashboard screen (add form is Stage 7.2); Stage 6 proves responsiveness via the dev-only exercise.

## 5. Merge checklist

1. All Group verifications in plan.md recorded (per-phase commits `feat(6.1):`, `feat(6.2):`, closeout `docs(6.x):`).
2. §1 and §2 boxes above ticked with evidence pointers.
3. `specs/progress.md` updated: Stage 6 status, §5 tracker, §6 entry, §7 decisions, §11 summary.
4. PR opened from `feature/stage-6-dashboard` → `master`; merge only after review.
