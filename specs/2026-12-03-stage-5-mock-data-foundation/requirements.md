# Stage 5 — Domain Models & Mock Data: Requirements

> Planning package. Stage 5 of Part A (roadmap Phases 5.1 + 5.2). Predecessor: Stage 4 (merged via PR #6). No backend dependencies.

## 1. Scope

### In scope

**Phase 5.1 — Domain types and fixtures**

- Typed domain models matching tech-stack.md §6: `Application` (with `ApplicationStatus`, `WorkType`, `EmploymentType` unions), `Company`, `ApplicationEvent`, `UserProfile`.
- Realistic fixtures under `src/lib/mock/data/`:
  - Company records (several, varied — with/without location, website, notes).
  - Applications covering **all four statuses** (applied / interview / offer / rejected), all four employment types, all three work types, realistic and varied application dates (spanning ≥ 30 days for the Stage 6 activity chart), salaries present and absent.
  - Timeline events associated with the relevant applications (status histories, interview milestones) — historical events preserved.
  - A profile fixture.

**Phase 5.2 — Repository interfaces and mock repositories**

- Repository contracts in `src/repositories/interfaces/`: application, company, profile (tech-stack.md §4 pattern: `getAll`, `getById`, `create`, `update`, `delete` + query methods).
- Mock implementations in `src/repositories/mock/`:
  - CRUD, retrieval, and queries (search / status filter / sort).
  - **Atomic status update**: changing an application status updates the application **and** appends a timeline event together; historical events are never deleted.
  - UI features access repositories, never fixture arrays directly.

### Out of scope (scope reduction, 2026-12-03)

- Application **edit** screen (applications: list, search, filter, sort, add, view detail, update status, delete).
- Profile & Settings stage — Profile tab is a static mock card with mock sign-out. The profile repository is therefore **read-only + minimal** (no `update` contract unless Stage 9.3's avatar work needs one — decided then).
- No Realtime, no AI Gateway, no Neon Object Storage.
- No TanStack Query / Zustand wiring — Stages 6–7 introduce data fetching; Stage 5 stays pure TypeScript + fixtures + repos.

## 2. Context

- `mission.md` §8 rules constrain this stage: status changes appear in the timeline, historical timeline records preserved, every application belongs to a company, mock data separate from UI components.
- `tech-stack.md` §4/§5/§6 define the repository pattern, mock-data layout (`src/lib/mock/data/`), and the four domain model shapes (application-domain types, not DB schema — ownership fields arrive in Part B).
- Roadmap Phase 5.1/5.2 acceptance: "All UI features can retrieve and update mock data through repository interfaces." Since Stages 6–7 are the UI consumers, Stage 5 verification is non-UI: type discipline + a dev-only smoke exercise of the repositories.

## 3. Dependencies between phases

Strictly sequential; each group consumes the previous:

1. **Domain types** → everything downstream depends on them. Includes removing the `src/types/index.ts` placeholder (per its own doc comment) and rewiring `StatusBadge`'s stubbed `ApplicationStatus` union to the real type.
2. **Fixtures** → depend on types. Must exist before repositories so mocks have a data source.
3. **Repository interfaces** → depend on types (entity + create/update input types). No runtime deps.
4. **Mock repositories** → depend on interfaces + fixtures (consume fixtures as initial in-memory state).
5. **Verification** → depends on all above.

No dependency on any prior stage's UI work beyond the `StatusBadge` stub swap. Stage 5 adds **zero new dependencies** and touches **no screens**.

## 4. Decisions

| #   | Decision                                                                                                                | Rationale                                                                                                                                            |
| --- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Domain types live in `src/types/` (re-exported through `src/domain/` groups per tech-stack.md §3 layout)                | Tech-stack §6 says "shared TypeScript domain models"; the `domain/` folders hold per-domain logic/types so Stages 6–7 hooks import from their domain |
| D2  | Mock repositories keep in-memory state initialized from fixtures (resettable); no local persistence                     | Roadmap 4.2 pattern ("in-memory or simple local state"); persistence adds surface without a consumer                                                 |
| D3  | Status update is a dedicated repository method (`updateStatus` or similar) that mutates app + appends event in one call | Matches roadmap 7.3 atomicity requirement in the mock layer                                                                                          |
| D4  | Profile mock repo is minimal/read-only for this stage                                                                   | Scope reduction: profile is a static mock card                                                                                                       |
| D5  | No new npm dependencies                                                                                                 | Repository pattern is plain TS; nothing to install                                                                                                   |
| D6  | Ids are plain strings (mock-generated); UUIDs arrive with the Part B schema                                             | Tech-stack §7 UUID rule is a database rule; mocks only need uniqueness                                                                               |

Decisions requiring user confirmation should be raised before the corresponding group begins.
