# Stage 7 — Applications and Companies Screens: Validation & Merge Gate

> Every item must pass before the branch merges to `master`. Evidence recorded in
> `specs/progress.md` §6 (Stage 7 closeout entry).

## 1. Acceptance criteria (roadmap Stage 7)

### Phase 7.1 — Applications list

| #     | Criterion                                                                                                    | Evidence                                                                                                                                |
| ----- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| 7.1.1 | Header shows title, subtitle, and an add action navigating to `/applications/add`                            | Route walk + tap-through on web render                                                                                                  |
| 7.1.2 | Search matches job title and company name (case-insensitive)                                                 | Search for a fixture job-title fragment and a company name; both recompose the list                                                     |
| 7.1.3 | Status filters All / Applied / Interview / Offer / Rejected each filter correctly                            | Tap each chip; list contents match fixture statuses per filter                                                                          |
| 7.1.4 | Sorting Most Recent / Oldest orders the list by `appliedAt`                                                  | Toggle both orders; compare against the fixture date spread                                                                             |
| 7.1.5 | Application cards show logo, job title, company, work arrangement, employment type, application date, status | Rendered via `ApplicationCard` + domain label maps; hand-check against fixtures                                                         |
| 7.1.6 | List data flows through the mock repository via a feature hook (no direct fixture imports)                   | Grep: no `src/app/**` / `src/components/**` / `src/features/**` file imports `@/lib/mock/data/*`; screen consumes `useApplicationsList` |
| 7.1.7 | Composed query correctness — search + filter + sort compose (no chaining loss)                               | Combined search + status filter + sort produces the intersection; `list()` is the single read path                                      |

### Phase 7.2 — Add application form

| #     | Criterion                                                                                                                        | Evidence                                                                                               |
| ----- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 7.2.1 | Form fields present: job title, company selector, location, work type, employment type, job URL, application date, status, notes | Rendered inspection of `/applications/add` modal                                                       |
| 7.2.2 | Required-field validation blocks submit (job title, company)                                                                     | Submit empty → inline errors, no record created                                                        |
| 7.2.3 | URL validation rejects invalid `jobUrl`                                                                                          | Enter a malformed URL → Zod error, no submit                                                           |
| 7.2.4 | Date validation / default — `appliedAt` parseable, defaults to today                                                             | Submit with defaults succeeds; invalid date entry is blocked                                           |
| 7.2.5 | Company selector lists companies and includes an add-new-company action                                                          | Selector opens the sheet; quick-add creates a company that appears in the selector and can be selected |
| 7.2.6 | Valid submit creates the application via the mock repository                                                                     | New record appears in the applications list (focus refetch) and increments dashboard metrics           |

### Phase 7.3 — Application detail and status update

| #     | Criterion                                                                                                      | Evidence                                                                                                                |
| ----- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 7.3.1 | Detail shows logo, job title, company, status, location, salary (or "—"), application date, notes, quick links | Rendered inspection of `/applications/[id]` for a fixture application                                                   |
| 7.3.2 | Detail is read-only apart from status updates (no edit route)                                                  | Diff shows no `applications/edit` route created; detail has no edit affordance                                          |
| 7.3.3 | Chronological timeline renders events with icons (known types mapped, unknown → neutral fallback)              | Fixture events render in `occurredAt` order with mapped Lucide icons                                                    |
| 7.3.4 | Status update atomically updates the application **and** appends one timeline event                            | Change status once → badge updates + exactly one new timeline event; mock `updateStatus` is the only path (no `update`) |
| 7.3.5 | Historical timeline events are never deleted by status changes                                                 | Change status repeatedly; earlier events remain in order                                                                |

### Phase 7.4 — Delete and empty states

| #     | Criterion                                                                     | Evidence                                                                    |
| ----- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 7.4.1 | Application delete requires a confirmation dialog                             | Trash icon → `ConfirmationDialog`; cancel keeps the record; confirm deletes |
| 7.4.2 | After delete the record is gone from the list and dashboard metrics recompute | Return to list (focus refetch) — card absent; dashboard totals drop         |
| 7.4.3 | Empty state: no applications at all                                           | Fresh/reset repository → "No applications yet" `EmptyState` with Add CTA    |
| 7.4.4 | Empty state: no search results                                                | Nonsense query → "No results found" `EmptyState` (no CTA)                   |
| 7.4.5 | Empty state: no results for a selected status                                 | Filter with zero matches → results-variant `EmptyState`                     |

### Phase 7.5 — Companies list

| #     | Criterion                                                               | Evidence                                                                                                                |
| ----- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 7.5.1 | Header shows title, subtitle, add action navigating to `/companies/add` | Route walk + tap-through                                                                                                |
| 7.5.2 | Search filters companies by name                                        | Search for a fixture company fragment; grid recomposes                                                                  |
| 7.5.3 | Company cards show logo, name, application count, last application date | Rendered via `CompanyCard`; counts/dates hand-checked against fixtures (derived via `summarizeCompanies`, not literals) |
| 7.5.4 | Empty states: no companies / no search results                          | Fresh repository vs nonsense query                                                                                      |

### Phase 7.6 — Add and edit company

| #     | Criterion                                                     | Evidence                                                                      |
| ----- | ------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 7.6.1 | Company form fields: name, website, location, notes           | Rendered inspection of `/companies/add` modal and `/companies/edit/[id]` push |
| 7.6.2 | Validation: name required; website (when present) a valid URL | Submit empty name / malformed URL → inline errors                             |
| 7.6.3 | Create via the mock company repository                        | New company appears in the companies list and in the add-application selector |
| 7.6.4 | Edit reuses the form with prefilled values                    | `/companies/edit/[id]` prefilled from the record; changes persist to the list |

### Phase 7.7 — Company detail

| #     | Criterion                                                                           | Evidence                                                                                                                            |
| ----- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 7.7.1 | Detail shows logo, name, website, application count, interview count, about section | Rendered inspection of `/companies/[id]` for a fixture company                                                                      |
| 7.7.2 | Related applications display for the company and navigate to their detail           | `ApplicationCard` rows; tap-through                                                                                                 |
| 7.7.3 | Delete with confirmation; safe behavior when applications exist                     | Deleting a company with applications → typed `{ ok: false, reason: "has_applications" }` renders the inline notice; company remains |
| 7.7.4 | Deleting a company with no applications succeeds                                    | Empty company → confirm → removed from the list                                                                                     |

## 2. Definition of Done gate (roadmap §3)

- [ ] Feature works (7.1–7.7 criteria above, including the acceptance workflow Create → List → Search → Filter → Detail → Update Status → Timeline → Delete).
- [ ] Existing completed features still work — route walk: `/`, `/sign-in`, `/home`, `/applications`, `/companies`, `/profile`, `/components`, `/navigation` all HTTP 200; dashboard metrics/recent/chart react to Stage 7 mutations (focus refetch); `home.tsx` visually unchanged apart from the helper import swap.
- [ ] TypeScript passes — `npx tsc --noEmit` clean.
- [ ] Lint passes — `npx expo lint` clean.
- [ ] Format passes — `npx prettier --check .` clean.
- [ ] Validation and error states handled — form validation (required/URL/date), loading (`Skeleton`), error (`ErrorState` + retry), not-found detail, and all four empty-state variants.
- [ ] No unnecessary dependencies — `master...HEAD` does not touch `package.json` (`react-hook-form`, `zod`, `@hookform/resolvers`, `@expo/ui` already installed).
- [ ] No unrelated screens modified — diff limited to Stage 7 routes/features/domain, the two new shared components, the two repository extensions, the sanctioned `home.tsx` helper import swap, and the dashboard hook's focus-refetch addition; planning package + `specs/progress.md`.
- [ ] Follows the project constitution — repository-pattern data flow (Screen → feature hook → repository interface → mock repository), counts derived not hardcoded, atomic status+timeline via `updateStatus`, destructive actions confirmed, token-only styling.
- [ ] Reviewed before the next stage — stage review against this file.

## 3. Hard-boundary checks (Part A)

- [ ] Backend-artifact grep: no Neon / Better Auth / Drizzle / fetch-to-API code introduced (doc-comment mentions of the Part B swap are acceptable).
- [ ] No new dependency at all (the stage adds zero packages).
- [ ] Mock data remains isolated from UI (`src/lib/mock/data/` imported only by `src/repositories/mock/`).

## 4. Deferred to later stages (not Stage 7 failures)

- Interactive tap/scroll/device QA — Stage 11 (no emulator attached; established fallback).
- Visual pixel-fidelity pass against the reference image — Stage 11.
- TanStack Query / real backend swap of these repositories — Part B (Phase 9.2; the composed `list()` maps 1:1 to the Phase 9.1 endpoint).
- Search debouncing over a real network — Part B (mock is instant; noted in the hook).
- Timeline event creation UI (free-form events beyond status changes) — not in roadmap scope; events are created only via status updates.
- Profile avatar upload — Phase 9.3 (Part B).

## 5. Merge checklist

1. All Group verifications in plan.md recorded (per-group commits `feat(7.1):` … `feat(7.7):`, closeout `docs(7.x):`).
2. §1 and §2 boxes above ticked with evidence pointers.
3. `specs/progress.md` updated: Stage 7 status, §5 tracker, §6 closeout entry, §7 decisions D1–D7, §11 summary — including the reconciliation note that roadmap.md's merged Stage 7 covers Applications **and** Companies (what progress.md had tracked as separate Stages 7–8).
4. PR opened from `feature/stage-7-applications-and-companies` → `master`; merge only after review.
