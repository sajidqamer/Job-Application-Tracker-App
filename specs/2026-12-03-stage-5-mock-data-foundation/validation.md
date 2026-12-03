# Stage 5 — Domain Models & Mock Data: Validation

> Merge gate. Every criterion must pass before the PR merges to `master`. Evidence recorded per item at closeout.

## 1. Acceptance criteria (roadmap Phase 5.1 / 5.2)

| #   | Criterion                                                                                                                         | Evidence                                                                                                                                 |
| --- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Typed domain models exist for application, company, timeline event, profile — matching tech-stack.md §6                           | `src/types/` contents; tsc passes; §6 stub unions removed from `status-badge.tsx`                                                        |
| 2   | Realistic fixtures: companies; applications covering all four statuses; timeline events on relevant applications; profile fixture | Fixture files under `src/lib/mock/data/`; checklist against §5 requirements (statuses, employment types, work types, date spread, notes) |
| 3   | Repository contracts defined for applications, companies, profile                                                                 | `src/repositories/interfaces/*` compile standalone                                                                                       |
| 4   | Mock repositories implement CRUD, retrieval, and search/filter/sort                                                               | `src/repositories/mock/*`; smoke exercise output                                                                                         |
| 5   | Status update is atomic in the mock layer and appends a timeline event; historical events never deleted                           | Smoke exercise: `updateStatus` asserts the new event exists and prior events are intact                                                  |
| 6   | UI features access repositories, never fixture arrays                                                                             | Grep: `src/app/`, `src/components/`, `src/features/` contain no `@/lib/mock/data` imports                                                |
| 7   | The `@/types` alias-proof placeholder is removed and its import deleted                                                           | `src/types/index.ts` holds real types; `src/app/index.tsx` no longer imports it                                                          |

## 2. Quality gate (Definition of Done)

1. **Requested feature works** — smoke exercise of every repository method passes (create → search → filter → sort → updateStatus → delete → delete-guard).
2. **Existing features still work** — app boots (web render + Android entry bundle compiles); Stage 4 routes unchanged; `src/app/` diff limited to the alias cleanup.
3. **TypeScript** — `npx tsc --noEmit` clean.
4. **Lint** — `npx expo lint` clean.
5. **Format** — `npx prettier --check .` clean.
6. **No unnecessary dependencies** — `git diff master...HEAD` touches no `package.json` / `package-lock.json`.
7. **No unrelated screens modified** — `(tabs)`, `(auth)`, detail/add route files absent from the diff (except the documented alias cleanup); `src/components/ui/` diff limited to `status-badge.tsx`.
8. **No backend artifacts** — grep for `neon|better.?auth|drizzle` in `src/` returns nothing.
9. **Boot check** — dev server starts, root route HTTP 200, Android entry bundle compiles.

## 3. Known deferrals

- Interactive device QA — Stage 11 (D6 fallback pattern from prior stages).
- UI consumption of the repositories — Stages 6–7; Stage 5 proves _availability_, not _integration_.
- Dev-only `(dev)` harness, if used for the smoke exercise, is removed before merge (temporary module evidence captured in the closeout commit notes).

## 4. Progress tracker

On a passing gate: update `specs/progress.md` (Stage 5 → Completed in the Part A table and Stage Completion Log; §5 tracker → plan Stage 6; §6 history entry; §7 decisions; §11 summary) — this is itself a merge requirement.
