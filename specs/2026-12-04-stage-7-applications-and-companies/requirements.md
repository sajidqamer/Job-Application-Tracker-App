# Stage 7 — Applications and Companies Screens: Requirements & Context

> Stage: 7 (Part A — UI-First Development) · Date: 2026-12-04 · Branch: `feature/stage-7-applications-and-companies`
>
> Roadmap reference: `specs/roadmap.md` Stage 7 (Phases 7.1–7.7, merged Applications + Companies) · Visual reference: `design/job app tracker reference.png` (second through sixth screens)

> **Scope decision (2026-12-04, user decision):** `specs/roadmap.md` merges Applications (7.1–7.4) and Companies (7.5–7.7) into a single Stage 7; `specs/progress.md` had been tracking Companies as a separate "Stage 8". This package follows roadmap.md — one stage, one branch, phases 7.1–7.7 — and `specs/progress.md` is reconciled to the merged numbering at closeout.

## 1. Scope

Build the Applications and Companies features as the second through sixth screens of Part A, wired to the Stage 5 mock repositories:

- **Phase 7.1 — Applications list**: header (title, subtitle, add action), search by job title and company, status filters (All / Applied / Interview / Offer / Rejected), sorting (Most Recent / Oldest), application cards (logo, job title, company, work arrangement, employment type, application date, status) connected to the mock application repository.
- **Phase 7.2 — Add application form**: job title, company selector (with an add-new-company action), location, work type, employment type, job URL, application date, status, notes; validation of required fields, URLs, and dates; connected to the mock application repository.
- **Phase 7.3 — Application detail and status update**: read-only detail (logo, job title, company, status, location, salary, application date, notes, quick links); chronological timeline component with icons; status update that atomically updates the application **and** appends a timeline event (the Stage 5 mock `updateStatus` already does this); historical events never deleted.
- **Phase 7.4 — Delete and empty states**: delete with a confirmation dialog and mock deletion; empty states for no applications, no search results, and no results for a selected status.
- **Phase 7.5 — Companies list**: header (title, subtitle, add action), search by company name, company cards/grid (logo, name, application count, last application date), empty states for no companies and no search results.
- **Phase 7.6 — Add and edit company**: company form (name, website, location, notes) with required-field validation; create via the mock company repository; edit reuses the form with prefilled values.
- **Phase 7.7 — Company detail**: logo, name, website, application count, interview count, about section; related applications for the selected company; delete with confirmation and safe behavior for companies that have related applications.

**Acceptance (roadmap):** the applications workflow Create → List → Search → Filter → Detail → Update Status → Timeline → Delete works with mock data, and company creation, editing, search, details, and application relationships work with mock data.

## 2. In / Out of Scope

**In scope**

- `(tabs)/applications.tsx` and `(tabs)/companies.tsx` become real list screens (replace Stage 3 placeholders).
- `applications/add.tsx`, `applications/[id].tsx`, `companies/add.tsx`, `companies/edit/[id].tsx`, `companies/[id].tsx` placeholder routes get real implementations (root `_layout.tsx` navigation config is already in place — verify only).
- `src/features/applications/` and `src/features/companies/` feature hooks (Stage 6 pattern: injectable repos, loading/error, `refresh()`).
- Domain pure functions under `src/domain/application/` and `src/domain/company/` (mirrors `src/domain/dashboard/`).
- Two small shared components where no existing component covers the need: a filter chip row and a tab-screen title header (Stage 2 inventory has no chips; `ScreenHeader` is back-button-only).
- Two repository interface extensions needed by the phases: a composed list query and a timeline-event read (see D1).
- A minimal focus-refetch addition to `src/features/dashboard/use-dashboard-data.ts` so dashboard metrics/recent list stay responsive to Stage 7 mutations (Phase 6.2's contract, now that mutations exist).

**Out of scope**

- Application **edit** screen — cut by the 2026-12-03 scope reduction; the detail screen is read-only apart from status updates (no route exists and none is created).
- Forgot-password / social sign-in, settings screens — cut by the same reduction (Stage 4 scope).
- Profile avatar upload — Phase 9.3 (Part B, Neon Object Storage).
- Real backend, Neon, Better Auth, TanStack Query — Part B hard boundary; TanStack Query enters with the network layer per Stage 6 D6.
- Interactive device/emulator QA and pixel-fidelity pass — Stage 11.
- Dark mode, notifications, AI — no roadmap scope.

## 3. Dependencies

### On completed stages (all satisfied)

| Dependency                                                                                                                                                                                                                                                                                                                                                | Source     | Status |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ------ |
| Design tokens (`@/theme`)                                                                                                                                                                                                                                                                                                                                 | Stage 1    | ✅     |
| `ApplicationCard`, `CompanyCard` (built, unused), `StatusBadge`, `Button`, `TextField`, `SearchInput`, `MultilineInput`, `DateInput`, `SelectInput`, `RadioSelector`, `Checkbox`, `BottomSheet`, `Modal`, `ConfirmationDialog`, `EmptyState`, `ErrorState`, `Skeleton`, `Logo`, `Avatar`, `Divider`, `SectionHeading`, `BackButton`, `Icon`, `MetricCard` | Stage 2    | ✅     |
| `Screen`, `ScreenHeader`, tab shell, session-guarded tabs, route groups (`applications/*` modals, `companies/*` pushes) — root `_layout.tsx` already fully configured for Stage 7                                                                                                                                                                         | Stage 3    | ✅     |
| Mock session gating the tabs                                                                                                                                                                                                                                                                                                                              | Stage 4    | ✅     |
| `ApplicationRepository` (CRUD, `updateStatus` atomic + timeline append, `search`/`filterByStatus`/`sortBy`, `getApplicationsByCompany`), `CompanyRepository` (CRUD, guarded delete → typed `DeleteCompanyResult`), `ProfileRepository`; fixtures: 13 applications (all statuses), 7 companies, ~10 timeline events, 1 profile                             | Stage 5    | ✅     |
| Dashboard pattern (`use-dashboard-data.ts` hook + `(tabs)/home.tsx` screen) as the implementation template; RHF + Zod mechanism from the sign-in/sign-up forms (`react-hook-form`, `zod`, `@hookform/resolvers` already installed); `@expo/ui` (for the date picker) already installed                                                                    | Stages 4–6 | ✅     |

### Phase-to-phase dependencies within Stage 7

```
Group 1 — repo surface + shared primitives (list(), getEventsByApplication,
          labels/summary domain fns, FilterChips, ScreenTitleHeader)
    |
    +--> 7.1 Applications list (Group 2)            [needs list(), chips, title header]
    |         |
    |         +--> 7.2 Add application (Group 3)    [needs companies schema, quick-add
    |         |                                      sheet, repos from Group 1]
    |         |
    |         +--> 7.3 Detail / status / timeline (Group 4)  [needs 7.1 (navigate from list)
    |                 |                               + getEventsByApplication from Group 1]
    |                 +--> 7.4 Delete + empty states (land inside Groups 2 and 4)
    |
    +--> 7.5 Companies list (Group 5)               [needs summarizeCompanies (Group 1),
              |                                      ScreenTitleHeader (Group 1)]
              +--> 7.6 Company add/edit (Group 6)   [needs companyFormSchema (Group 3's
              |                                      file, first used by quick-add)]
              +--> 7.7 Company detail + safe delete (Group 7)  [needs 7.5–7.6]

All --> Group 8 — Closeout (verification, progress.md, reconciliation to merged stage)
```

Applications come first: the list needs only existing fixtures/repositories, and the add-application form needs `CompanyRepository` but not the companies UI (quick-add is a self-contained sheet). Companies come second so the shared primitives (title header, chips, focus-refresh) are already proven, and so the Group 3 company schema/quick-add generalizes into the full company form without rework.

## 4. Key Decisions

Recorded for `specs/progress.md` §7; rationale in plan.md task groups.

- **D1 — Composed list query + events read added to `ApplicationRepository`.** The Stage 5 `search`/`filterByStatus`/`sortBy` methods each read the full underlying table independently — calling them in sequence does not compose (chaining loses earlier steps). Add `list(options?: ApplicationListOptions)` (query + status + sort, one pass over state) and `getEventsByApplication(applicationId)` (chronological event read for the 7.3 timeline; roadmap Phase 9.1 plans a timeline retrieve API, so the read belongs on the interface). Re-implement `search`/`filterByStatus`/`sortBy` as one-line delegates to `list()` so the Stage 5 contract is preserved and Part B implements one composed endpoint 1:1.
- **D2 — Freshness: hand-rolled hooks + silent refetch on focus.** Continue the Stage 6 hook skeleton (injectable repositories defaulting to mock singletons, `loading` starts `true`, `error` state, stale-guarded `useEffect`, `refresh()`). No TanStack Query (Stage 6 D6). Cross-screen mutation freshness (status change on detail → list; quick-added company → selector; company create/edit → list; any Stage 7 mutation → dashboard) uses a silent `useFocusEffect` refetch — repositories re-read without toggling `loading`, so content stays visible (no skeleton flash). Requires the minimal dashboard-hook addition listed in scope.
- **D3 — Zod schemas colocated per feature.** `src/features/applications/schemas.ts` (add-application form) and `src/features/companies/schemas.ts` (company form, created in Group 3 where quick-add first consumes it, reused by Group 6's add/edit). Follows the Stage 4 precedent of schemas near their screens while enabling 7.6's "edit reuses the form". Zod 4: use `z.url()` (not the deprecated `z.string().url()`).
- **D4 — Company quick-add is an in-place BottomSheet mini-form.** The add-application form's company selector opens a `BottomSheet` with search + selectable company list + a compact quick-add form (same `companyFormSchema`). Navigating to `/companies/add` instead would push a route on top of the add-application modal and lose all entered RHF state; the sheet avoids navigation and state loss and reuses existing components.
- **D5 — Timeline icons: local free-form-string map with neutral fallback.** `eventType` is a free-form string by type design; the timeline component maps known types to Lucide icons (`submitted`→Send, `reviewed`→Eye, `interview`→Users, `offer`→Trophy, `rejected`→XCircle) and unknown types fall back to a neutral `Circle` — no code change needed for future event types.
- **D6 — Ordering: applications first, companies second.** Dependency rationale in §3.
- **D7 — Scope details.** Salary fields are omitted from the add-application form (roadmap 7.2 does not list them; the detail screen renders "—" when salary is absent). Company detail's interview count is derived from related applications' current status (`status === "interview"`), not from timeline events. The add-application date defaults to today, status defaults to `applied`.

## 5. Constraints (from roadmap / CLAUDE.md / DoD)

1. Every application belongs to a company; the form must enforce a company selection (mission §8).
2. Status updates must atomically append a timeline event, and historical events are never deleted — the Stage 5 `updateStatus` mock is the only path; the detail screen must not call `update` for status changes.
3. Destructive actions (application delete, company delete) require `ConfirmationDialog` confirmation; company delete must render the typed `DeleteCompanyResult` blocked state, never try/catch it.
4. Metrics/counts are derived from records, never hardcoded (application counts on company cards come from `summarizeCompanies`; interview count from status).
5. No backend dependencies (Part A boundary); backend-artifact grep stays green.
6. No unrelated screens modified — sanctioned related edits are limited to the `home.tsx` label-helper import swap and the dashboard hook's focus refetch (both required to keep Stage 6 contracts true); everything else in the diff is Stage 7 surface.
7. No new dependencies — `react-hook-form`, `zod`, `@hookform/resolvers`, `@expo/ui` are all already installed; the only "new" shared components are the two genuinely-missing ones listed in scope.
8. Token discipline — no design values outside `src/theme/`; reuse Stage 2 components before building anything.
9. One commit per task group on the feature branch; update `specs/progress.md` after each completed phase; keep the app runnable throughout; typecheck + lint + format pass at each group gate.
