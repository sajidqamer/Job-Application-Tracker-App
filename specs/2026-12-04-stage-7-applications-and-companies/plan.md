# Stage 7 — Applications and Companies Screens: Implementation Plan

> Ordered task groups. Each group ends with its verification run before the commit
> (`npx tsc --noEmit`, `npx expo lint`, `npx prettier --check .`).
> Commit prefix: `feat(7.1):`, `feat(7.2):`, `feat(7.3):`, `feat(7.5):`, `feat(7.6):`, `feat(7.7):`, `docs(7.x):`.

## Group 1 — Repository surface + shared primitives (prereq for 7.1–7.3)

Foundation for both halves; no screens yet. Maps to roadmap Phase 7.1/7.3 prerequisites.

1. Extend `src/repositories/interfaces/application.repository.ts` (D1):
   - `ApplicationListOptions` — `{ query?: string; status?: ApplicationStatusFilter; sort?: ApplicationSortOrder }`.
   - `list(options?: ApplicationListOptions): Promise<Application[]>` — the composed list query (doc comment states it mirrors Phases 7.1/9.1).
   - `getEventsByApplication(applicationId: string): Promise<ApplicationEvent[]>` — chronological (ascending `occurredAt`) event read for the 7.3 timeline.
2. Extend `src/repositories/mock/application.mock.ts` to match (interface + impl land in the same commit):
   - Implement `list()` as one pass over the in-memory array: status filter → search (job title + company name, case-insensitive) → sort, reusing the existing comparator/filter logic.
   - Re-implement `search`, `filterByStatus`, `sortBy` as one-line delegates to `list()` (behavior identical to Stage 5).
   - Implement `getEventsByApplication` (filter by `applicationId`, sort ascending, deep-copy).
   - If cheap, make the mock's search read the live company list (via the existing cross-module import pattern) so quick-added companies are searchable by name; otherwise flag as a known mock limitation in a comment.
3. Create `src/domain/application/labels.ts` — `WORK_TYPE_LABELS`, `EMPLOYMENT_TYPE_LABELS`, `STATUS_FILTER_OPTIONS` (All/Applied/Interview/Offer/Rejected), `SORT_ORDER_OPTIONS`, plus `formatDate(iso)` and `initialsOf(name)` extracted from `src/app/(tabs)/home.tsx` so Stage 7 screens don't re-duplicate them.
4. Create `src/domain/company/summary.ts` — `summarizeCompanies(companies, applications): CompanySummary[]` with `CompanySummary = { company: Company; applicationCount: number; lastApplicationAt: string | null }` (pure, derived from records only). Update both `src/domain/*/index.ts` barrels.
5. Create `src/components/ui/filter-chips.tsx` — horizontal single-select chip row: `type FilterChip = { value: string; label: string }`, props `{ options; value; onChange; style? }`; selected chip uses `colors.primary` tint per reference, unselected uses surface + border; `accessibilityRole="button"` + `accessibilityState={{ selected }}`. Export from the `ui` barrel.
6. Create `src/components/layout/screen-title-header.tsx` — tab-screen header: `{ title; subtitle?; actionIcon?; onActionPress? }` (title + subtitle left, optional icon `Button variant="iconButton"` right; `ScreenHeader` stays back-button-only and unchanged). Export from the `layout` barrel.
7. Minimal dedup refactor: update `src/app/(tabs)/home.tsx` to import `formatDate`/`initialsOf`/label maps from `@/domain` instead of its private copies. Nothing else in `home.tsx` changes.

**Verify:** typecheck/lint/format clean; inspection shows `list()` composes filter+search+sort and the delegates behave as before; dashboard still renders identically after the import swap.

## Group 2 — Applications list screen (Phase 7.1 + 7.4 list-side empty states)

8. Create `src/features/applications/use-applications-list.ts` (D2 pattern):
   - Injectable `applicationRepository` (default mock) + `companyRepository` for the name lookup.
   - State: `{ query, status, sort }` controls; a stale-guarded fetch re-runs `applicationRepository.list({ query: trimmed, status, sort })` on control change — one composed call per change (no debounce; mock is instant — note Part B debouncing in a comment).
   - Separate `getAll()` read for `totalCount` so `emptyVariant` distinguishes "no applications at all" from "no results for this search/filter".
   - `companiesById` lookup map (dashboard's pattern) for card company names.
   - Silent `useFocusEffect` refetch (D2) so returning from add/detail shows mutations; `refresh()` (retry) is the loading variant of the same fetch.
   - Exposes `{ applications, totalCount, search, setSearch, status, setStatus, sort, setSort, loading, error, refresh, emptyVariant }`.
9. Add the silent focus refetch to `src/features/dashboard/use-dashboard-data.ts` (D2): extract the fetch into a shared `read()` used by both the mount effect and a new `useFocusEffect`; only the mount path sets `loading: true`. Public API unchanged.
10. Replace `(tabs)/applications.tsx` placeholder content:
    - `Screen scrollable` + `ScreenTitleHeader` (title "Applications", subtitle, `actionIcon={Plus}` → `router.push("/applications/add")`).
    - `SearchInput` (wired to `setSearch`), `FilterChips` for the five status filters, and a two-option `FilterChips` row for sort (Most Recent / Oldest).
    - `ApplicationCard` per row: initials logo, job title, company name (via `companiesById`), work/employment type labels, `formatDate(appliedAt)`, status; `onPress` → `/applications/${id}`.
    - Three-branch render exactly like `home.tsx`: `error` → `ErrorState onRetry={refresh}`; `loading` → list-shaped `Skeleton`s; content → cards.
    - Empty states (7.4): `emptyVariant === "no_applications"` → `EmptyState` with "Add Application" CTA; otherwise → `EmptyState` "No results found" (no CTA).

**Verify:** typecheck/lint/format clean; route walk `(tabs)/applications` renders; search/filter/sort each visibly recompose the list; empty states render with a freshly reset repository. Commit `feat(7.1): applications list with search, filters, sort, empty states`.

## Group 3 — Add application form (Phase 7.2)

11. Create `src/features/companies/schemas.ts` (D3; first consumer is the quick-add):
    ```ts
    export const companyFormSchema = z.object({
      name: z.string().min(1, "Company name is required"),
      websiteUrl: z.union([z.literal(""), z.url("Enter a valid URL")]).optional(),
      location: z.string().optional(),
      notes: z.string().optional(),
    });
    ```
    (Confirm the Zod 4 optional-URL idiom against the installed 4.6.7.)
12. Create `src/features/applications/schemas.ts` — `addApplicationSchema`: `jobTitle` required; `companyId` required ("Select a company"); `location` optional; `workType`/`employmentType` `z.enum` with defaults `remote`/`full_time`; `jobUrl` optional valid-URL-or-empty (`z.url()`); `appliedAt` non-empty date-parseable string; `status` `z.enum` default `"applied"`; `notes` optional. Salary fields intentionally omitted (D7).
13. Create `src/features/applications/use-add-application.ts`:
    - Injectable application + company repositories (defaults = mocks).
    - Exposes `{ companies, companiesLoading, creating, createError, createApplication(input), quickAddCompany(input) }`; `quickAddCompany` = `companyRepository.create` → re-read companies → return the created `Company`.
14. Create `src/features/applications/date-picker-sheet.tsx` — `BottomSheet` wrapping the `@expo/ui` `DateTimePicker` (`mode="date"`) inside `Host`, props `{ visible; onClose; value: Date; onChange: (iso: string) => void }`. Verify Expo Go behavior first; if the SwiftUI `Host` picker misbehaves, fall back to a manual YYYY-MM-DD `TextInput` in the sheet — no new dependency either way (D-referenced risk).
15. Create `src/features/applications/company-select-sheet.tsx` (D4) — `BottomSheet` with a `SearchInput` filter over `companies`, selectable rows (initials + name, selected row highlighted), and a "New Company" quick-add section (name/website/location/notes fields validated by `companyFormSchema`, submit calls `quickAddCompany` then selects the created company).
16. Replace `applications/add.tsx` (modal presentation already configured in the root layout):
    - `ScreenHeader title="Add Application"` (its BackButton dismisses the modal) + `Screen keyboardAvoiding scrollable`.
    - `useForm` + `zodResolver(addApplicationSchema)`; defaults `appliedAt` = today ISO, `status` = `"applied"` (D7).
    - Fields: `TextField` (job title); company row = `SelectInput` value=selected company name, `onPress` opens the select sheet, manual error `Text` below (`SelectInput` is display-only — no error prop); `TextField` (location); `RadioSelector` (work type, 3 options); `RadioSelector` (employment type, 4 options); `TextField` (job URL, `autoCapitalize="none"`); `DateInput` (formatted `watch("appliedAt")`, opens the date sheet, manual error text); status via `SelectInput` opening a small `BottomSheet` + `RadioSelector` (four statuses); `MultilineInput` (notes).
    - Submit: map RHF values → `CreateApplicationInput` (trim, drop empty optionals, normalize `appliedAt`) → `createApplication` → `router.back()`; the list picks the record up via focus refetch. `Button loading={isSubmitting}`; create failure surfaces via the error state (DoD 5).

**Verify:** typecheck/lint/format clean; route walk `/applications/add` renders; validation blocks empty required fields, bad URLs, bad dates; quick-added company appears in the selector and can be selected; submit creates the record (visible in the list on return). Commit `feat(7.2): add application form with company quick-add and date picker`.

## Group 4 — Application detail: timeline, status update, delete (Phases 7.3 + 7.4)

17. Create `src/features/applications/use-application-detail.ts`:
    - Injectable repositories; loads `Promise.all([getById(id), getEventsByApplication(id), getAll() for company lookup])`.
    - Exposes `{ application, company, events, loading, error, refresh, updatingStatus, updateStatus(status), deleting, deleteApplication() }`; not-found → `application === null` after load (screen renders a not-found `EmptyState` with a back CTA).
    - `updateStatus` calls the repository's atomic `updateStatus` (application status + timeline append in one call — never `update` for status changes) then refetches application + events. Focus refetch (D2) so revisits reflect changes.
18. Create `src/features/applications/timeline.tsx` — presentational `Timeline({ events })`: vertical list, leading icon bubble per event from the D5 map (`EVENT_ICONS[eventType] ?? Circle`), `title` + optional `description` + `formatDate`/time of `occurredAt`, connector line between items; empty timeline renders a muted "No activity yet" row.
19. Replace `applications/[id].tsx`:
    - `useLocalSearchParams<{ id: string }>()`; branches: error / loading skeleton / not-found / content.
    - Header row: `ScreenHeader title={application.jobTitle}` composed with a trailing destructive icon button (`Trash2`) — do not extend `ScreenHeader`.
    - Detail block: initials `Logo`, job title, company name, `StatusBadge`, meta rows (location; salary range + currency or "—" (D7); work/employment type labels; `formatDate(appliedAt)`), notes as read-only text in a `Card`, quick links: "View job posting" (`Linking.openURL(jobUrl)`) and "Company website" (`websiteUrl`) when present.
    - Status update: current status row opens a `BottomSheet` + `RadioSelector` (four statuses) → `updateStatus` → sheet closes, detail + timeline refetch (atomic append visible; historical events never removed).
    - Timeline: `SectionHeading title="Application Timeline"` + `Timeline events={events}`.
    - Delete (7.4): `ConfirmationDialog` ("Delete Application", message states timeline events are removed with it) → `deleteApplication()` → `router.back()`; the list refreshes on focus.

**Verify:** typecheck/lint/format clean; route walk `/applications/[id]` renders for fixture ids; a status change appends exactly one timeline event and updates the badge; repeated changes never delete history; delete removes the record and returns to the list. Commit `feat(7.3): application detail with timeline, status update, delete`.

## Group 5 — Companies list (Phase 7.5)

20. Create `src/features/companies/use-companies-list.ts`:
    - Injectable company + application repositories (defaults = mocks); fetch `Promise.all([getAll(), getAll()])`; `summarizeCompanies` in `useMemo`.
    - Search filters `summaries` by name in `useMemo` (name-only client filter mirrors `companyRepository.search`; using the repo's `search` plus a separate `getAll` for counts would double-fetch — document the choice). Focus refetch (D2).
    - Exposes `{ summaries, totalCount, search, setSearch, loading, error, refresh, emptyVariant: "no_companies" | "no_results" }`.
21. Replace `(tabs)/companies.tsx`:
    - `ScreenTitleHeader` (title "Companies", subtitle, `actionIcon={Plus}` → `/companies/add`) + `SearchInput`.
    - Two-column grid of `CompanyCard` (Stage 2 component, first consumer) with `flexBasis` cell wrappers (home's metric-grid trick): initials logo, name, `applicationCount` ("1 application"/"N applications"), `lastApplicationDate` ("Last: …" or "No applications"), `onPress` → `/companies/${id}`.
    - Branches: error / skeleton grid / content; empty states: no companies (`Building2` icon + "Add Company" CTA) vs no search results (`SearchX`).

**Verify:** typecheck/lint/format clean; route walk `(tabs)/companies` renders; counts and last-application dates match the fixtures by hand-check; search filters; both empty states render on a fresh repository. Commit `feat(7.5): companies list with search, derived counts, empty states`.

## Group 6 — Company add and edit (Phase 7.6)

22. Create `src/features/companies/use-company-form.ts`:
    - `useCompanyForm(id?: string, companyRepository = mockCompanyRepository)` — edit mode when `id` is present: loads the company for prefilled `initialValues` (null until loaded); `mode: "create" | "edit"`; `saveCompany(input)` → `create` or `update`; `saving`, `saveError` surfaced.
23. Create `src/features/companies/company-form.tsx` — shared presentational form (one implementation, two routes, per 7.6 "edit reuses the form"): `TextField` name, `TextField` website (`autoCapitalize="none"`), `TextField` location, `MultilineInput` notes; `zodResolver(companyFormSchema)`; props `{ defaultValues; submitting; onSubmit; submitLabel }`.
24. Replace `companies/add.tsx` — modal; `ScreenHeader title="Add Company"`; form → `saveCompany` → `router.back()` (list refreshes on focus).
25. Replace `companies/edit/[id].tsx` — push route; `ScreenHeader title="Edit Company"`; waits for `initialValues` (loading branch); same form; submit → `update` → back.

**Verify:** typecheck/lint/format clean; validation blocks an empty name and an invalid website; create appears in the list; edit opens prefilled and persists changes. Commit `feat(7.6): company add and edit form`.

## Group 7 — Company detail + safe delete (Phase 7.7)

26. Create `src/features/companies/use-company-detail.ts`:
    - Injectable repositories; loads the company + `getApplicationsByCompany(id)`; counts derived (applicationCount = related list length; interviewCount = `status === "interview"` count, D7); focus refetch so related applications reflect status changes/deletes.
    - `deleteCompany(): Promise<DeleteCompanyResult>` — the typed result is returned, never thrown.
    - Exposes `{ company, applications, applicationCount, interviewCount, loading, error, refresh, deleting, deleteCompany }`.
27. Replace `companies/[id].tsx`:
    - Header row: `ScreenHeader title={company.name}` + trailing edit icon (`/companies/edit/${id}`) + destructive trash icon.
    - Body: initials `Logo`, name, website row (`Linking.openURL`) when present, location, stats row (application count / interview count as two `MetricCard`-style tiles), About section (`SectionHeading` + notes text), `SectionHeading title="Applications"` + `ApplicationCard` rows (`onPress` → `/applications/${id}`); empty related list → muted "No applications yet" row with an "Add Application" CTA.
    - Delete: `ConfirmationDialog` → `deleteCompany()`; `{ ok: true }` → `router.back()`; `{ ok: false, reason: "has_applications", applicationCount }` → render a non-destructive inline notice ("This company has N applications. Delete or move them first.") and keep the company — the typed result is rendered, never caught as an exception (per repo contract).

**Verify:** typecheck/lint/format clean; route walk `/companies/[id]` renders; counts match the related list; blocked delete keeps the company and shows the notice; empty-company delete succeeds. Commit `feat(7.7): company detail with related applications and safe delete`.

## Group 8 — Stage closeout (verification + documentation)

28. Full gate: typecheck, lint, format; backend-artifact grep (no Neon/Better Auth/Drizzle references); mock-data-import grep (no `src/app|src/components|src/features` file imports `@/lib/mock/data/*`); DoD-6/7 diff check (`master...HEAD`: `package.json` untouched; only the sanctioned `home.tsx` import swap and dashboard-hook focus-refetch touch Stage 6 files; no unrelated screens in the diff).
29. Acceptance walk against the running app (roadmap Stage 7 acceptance):
    - Applications: Create (add form, incl. quick-add company mid-form) → List (new card appears on focus) → Search (job title + company) → Filter (each of 5 chips) → Sort (both orders) → Detail → Update Status (each status; timeline appends one event per change; events never removed) → Delete (confirmation; card gone; dashboard metrics drop via the focus refetch).
    - Companies: Create → appears in list **and** in the add-application selector → Edit (prefilled) → Detail (counts + related list) → Delete a company with applications → typed blocked message, company remains → Delete an empty company → removed.
    - Empty-state matrix: no applications / no companies (fresh repository), no search results on both tabs, no results for a selected status.
    - Dashboard regression (DoD 2): metrics, recent list, and chart react to Stage 7 mutations.
30. Update `specs/progress.md`: Stage 7 → Completed (only if all gates pass); §5 tracker; §6 closeout entry; §7 decisions D1–D7; §11 summary — including the reconciliation note that the roadmap's merged Stage 7 covers what progress.md had split as Stages 7–8. Commit `docs(7.x):`.

**Merge:** only after Group 8's gate passes (per the project workflow: Implement → Verify → Commit → Stage Review).
