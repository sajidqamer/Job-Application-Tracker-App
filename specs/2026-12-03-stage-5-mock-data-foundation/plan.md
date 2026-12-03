# Stage 5 — Domain Models & Mock Data: Plan

> Task groups are strictly ordered; each depends on the previous. One commit per group on the feature branch.

## Group 1 — Domain types (roadmap 5.1, part 1)

1. Inspect existing stubs: `src/types/index.ts` (alias-proof placeholder), the `ApplicationStatus` stub inside `src/components/ui/status-badge.tsx`.
2. Define the domain unions and models in `src/types/`:
   - `ApplicationStatus` = `"applied" | "interview" | "offer" | "rejected"`
   - `WorkType` = `"remote" | "hybrid" | "onsite"`; `EmploymentType` = `"full_time" | "part_time" | "contract" | "internship"`
   - `Application`, `Company`, `ApplicationEvent`, `UserProfile` exactly per tech-stack.md §6 (create/update inputs as separate `Create*Input` / `Update*Input` types for the repository layer).
3. Populate the `src/domain/{application,company,dashboard}` groups with per-domain type re-exports only (no logic yet — logic lands with Stages 6–7 hooks).
4. Remove the `src/types/index.ts` placeholder content and its `src/app/index.tsx` alias-proof import (documented two-file cleanup).
5. Rewire `status-badge.tsx` to import the real `ApplicationStatus` type.

**Check:** `npx tsc --noEmit` and `npx expo lint` clean; app still boots.

## Group 2 — Mock fixtures (roadmap 5.1, part 2)

1. Create `src/lib/mock/data/companies.ts` — ≥ 6 realistic companies (varied locations, websites, notes; stable ids).
2. Create `src/lib/mock/data/applications.ts` — ≥ 12 applications:
   - All four statuses represented; all four employment types; all three work types.
   - Dates spread over ≥ 30 days with several per recent week (Stage 6 activity chart needs shape).
   - Salary ranges on some, absent on others; job URLs, realistic notes on some.
   - Every application references an existing company id.
3. Create `src/lib/mock/data/timeline-events.ts` — timeline events for the applications whose histories demand them (status-transition events matching current status; interview rounds; submitted/reviewed events). Events reference application ids and have distinct `occurredAt` ordering.
4. Create `src/lib/mock/data/profile.ts` — one profile fixture.

**Check:** typecheck/lint/format clean; every fixture id reference resolves (compile-time consistency is fine to rely on tsc for).

## Group 3 — Repository interfaces (roadmap 5.2, part 1)

1. `src/repositories/interfaces/application.repository.ts` — `getAll`, `getById`, `create`, `update`, `delete`, plus queries: `search(query)` (job title + company), status filter, sort (most recent / oldest), and `updateStatus(id, status)` as the atomic method (returns updated application).
2. `src/repositories/interfaces/company.repository.ts` — `getAll`, `getById`, `search`, `create`, `update`, `delete` (delete-safe semantics documented on the interface), and a relationship query (applications-per-company counts for Stage 7.5 or plain `getApplicationsByCompany` on the application repo — pick one home, document).
3. `src/repositories/interfaces/profile.repository.ts` — minimal: `getProfile()`.
4. Export all interfaces through an `src/repositories/interfaces/index.ts` barrel.

**Check:** typecheck/lint clean (interfaces compile standalone; nothing imports mocks yet).

## Group 4 — Mock repositories (roadmap 5.2, part 2)

1. `src/repositories/mock/application.mock.ts` — in-memory state seeded from the fixtures; implements the full `ApplicationRepository`. `updateStatus` mutates the application **and** appends the matching timeline event in the same call (D3); deletion of an application also removes nothing from history other than by ownership of the records it owns (events die with the application in-memory; production semantics documented).
2. `src/repositories/mock/company.mock.ts` — seeded from company fixtures; search by name; create/update/delete with the "has related applications" guard returning a typed error/result so Stage 7.7 can render a safe message.
3. `src/repositories/mock/profile.repository.ts` (`profile.mock.ts` naming per tech-stack §5) — returns the fixture.
4. `src/repositories/mock/index.ts` barrel exporting singleton instances (D2: module-level in-memory state; reset helper exported dev-only for tests).
5. Grep gate: no file under `src/app/`, `src/components/`, or `src/features/` imports `@/lib/mock/data/*` directly (they will import repositories only — verified even though Stage 5 adds no consumers).

**Check:** typecheck/lint/format clean; app boots.

## Group 5 — Verification and closeout

1. Repo smoke exercise: a temporary dev-only module or test script exercising every mock repository method (create → search → filter → sort → updateStatus (assert event appended) → delete → delete-guarded company) — run, capture output, remove.
2. Full gate: `npx tsc --noEmit`, `npx expo lint`, `npx prettier --check`, backend-artifact grep (no Neon/Better Auth/Drizzle references), no-new-deps diff check (`master...HEAD` touches no `package.json`/lockfile), no-screen-diff check (`src/app/(tabs)`, `(auth)`, detail/add routes absent from diff except `index.tsx` alias cleanup).
3. Update `specs/progress.md`: Stage 5 → Completed, §5 tracker, §6 phase history, §7 decisions; §11 summary.
4. Stage closeout: push branch, PR to `master`.

**Acceptance (roadmap):** All UI features _can_ retrieve and update mock data through repository interfaces — proven by the interface + mock implementations compiling and passing the smoke exercise; UI consumption is Stages 6–7's job.
