# Job Application Tracker — Implementation Roadmap

## 1. Development Strategy

The project follows a strict UI-first development strategy.

The implementation is divided into two major parts:

### Part A — UI Development

Build the complete mobile application experience using mock data.

No real authentication, database, Neon Functions, or backend integration should be introduced during this part.

### Part B — Backend Development

After all screens and mock interactions are complete:

- Connect Neon MCP.
- Configure Neon services.
- Implement authentication.
- Create the database.
- Implement backend APIs.
- Replace mock repositories.
- Add advanced services.
- Prepare for production.

## 2. General Implementation Rules

1. Work on one small phase at a time.
2. Inspect the existing project before making changes.
3. Follow the product mission and technical constitution.
4. Reuse existing components.
5. Never create duplicate components unnecessarily.
6. Do not redesign previously completed screens without a reason.
7. Do not modify unrelated features.
8. Run TypeScript checks after meaningful changes.
9. Test every interactive element.
10. Keep the app runnable throughout development.
11. Do not introduce backend dependencies during Part A.
12. Mark a phase complete only after its acceptance criteria pass.

---

# PART A — COMPLETE UI DEVELOPMENT

> **Scope reduction (2026-12-03):** To keep the project achievable as a portfolio piece, the roadmap from Stage 4 onward was intentionally shrunk. Stages 0–3 are complete and unchanged. What was cut:
>
> - Forgot-password and social sign-in (email/password mock sign-in only).
> - ~~Sign-up~~ — **restored 2026-12-03 (user decision):** a mock sign-up screen is back in Stage 4, mirroring the sign-in pattern.
> - The entire Profile & Settings stage — the Profile tab becomes a static mock profile card with a mock sign-out action.
> - The application **edit** screen (applications remain: list, search, filter, sort, add, view detail with timeline, update status, delete).
> - Realtime and AI Gateway backend stages. Neon Object Storage is kept for one purpose only: profile avatar upload.

## Stage 0 — Project Foundation

### Phase 0.1 — Initialize Expo

- Create the Expo React Native project.
- Enable TypeScript.
- Configure Expo Router.
- Verify the project runs.

**Acceptance:** The starter application runs on Android and iOS.

### Phase 0.2 — Configure TypeScript

- Enable strict TypeScript.
- Configure path aliases.
- Establish naming conventions.
- Configure TypeScript scripts.

**Acceptance:** TypeScript checks pass.

### Phase 0.3 — Configure code quality

- Install ESLint.
- Install Prettier.
- Configure formatting rules.
- Add lint and format scripts.

**Acceptance:** The project passes linting and formatting checks.

### Phase 0.4 — Establish folder structure

Create the initial structure defined in tech-stack.md.

**Acceptance:** Routes, features, shared components, themes, types, and mock data have clear locations.

### Phase 0.5 — Configure assets

- Establish image and icon directories.
- Add required fonts.
- Add application assets.
- Configure the app icon and splash screen placeholders.

**Acceptance:** Assets load correctly.

---

## Stage 1 — Design System

### Phase 1.1 — Define color tokens

Implement:

- Primary purple.
- Secondary colors.
- Background colors.
- Surface colors.
- Text colors.
- Border colors.
- Semantic status colors.

### Phase 1.2 — Define typography

Implement:

- Display headings.
- Page titles.
- Section headings.
- Body text.
- Labels.
- Captions.
- Font weights and line heights.

### Phase 1.3 — Define spacing and sizing

Implement:

- Spacing scale.
- Border radii.
- Input heights.
- Button heights.
- Icon sizes.
- Card padding.
- Screen horizontal padding.

### Phase 1.4 — Define shadows and elevations

Establish consistent card and floating-element elevation.

### Phase 1.5 — Create theme configuration

Centralize all design tokens in reusable theme files.

**Acceptance:** No screen requires its own independent design tokens.

---

## Stage 2 — Shared UI Components

Build and verify components individually.

### Phase 2.1 — Buttons

Variants:

- Primary.
- Secondary.
- Outline.
- Ghost.
- Destructive.
- Icon button.

States:

- Default.
- Pressed.
- Disabled.
- Loading.

### Phase 2.2 — Inputs

Implement:

- Text input.
- Password input.
- Search input.
- Multiline input.
- Date input.
- Select input.

### Phase 2.3 — Cards

Implement:

- Standard card.
- Metric card.
- Application card.
- Company card.
- Settings card.

### Phase 2.4 — Status components

Implement status badges for:

- Applied.
- Interview.
- Offer.
- Rejected.

### Phase 2.5 — Other shared components

Implement:

- Avatar.
- Logo.
- Divider.
- Section heading.
- Back button.
- Icon wrapper.
- Toggle.
- Checkbox.
- Radio selector.
- Modal.
- Bottom sheet.
- Confirmation dialog.

### Phase 2.6 — Feedback components

Implement:

- Loading indicator.
- Skeleton.
- Empty state.
- Error state.
- Success feedback.

**Acceptance:** All shared components follow the same design system and are reusable.

---

## Stage 3 — Navigation and App Shell

### Phase 3.1 — Configure route groups

Create:

- Authentication route group.
- Main application route group.

### Phase 3.2 — Implement bottom navigation

Create:

- Home.
- Applications.
- Companies.
- Profile.

### Phase 3.3 — Implement tab layouts

Configure icons, labels, active states, and navigation behavior.

### Phase 3.4 — Implement screen layouts

Create reusable screen containers with safe-area and keyboard handling.

### Phase 3.5 — Implement navigation transitions

Configure appropriate navigation behavior for:

- Detail screens.
- Add screens.
- Edit screens.
- Settings screens.
- Modal screens.

**Acceptance:** All planned screens can be navigated to, even if their content is initially a placeholder.

---

## Stage 4 — Authentication (Mock) and Profile Placeholder

Authentication is visual and simulated at this stage. Sign-in and mock sign-up only — no forgot-password or social sign-in.

### Phase 4.1 — Sign-in screen

Implement:

- Welcome graphic.
- Email input with required-field and email-format validation.
- Password input with required-field validation and visibility toggle.
- Sign-in button.

### Phase 4.1b — Sign-up screen (restored 2026-12-03, user decision)

- Mock sign-up mirroring the sign-in pattern: name, email, password (with visibility toggle), confirm password.
- Validation: name required, email required + format, password required, confirmation must match.
- Submit signs in the mock session and enters the tabs; cross-links to/from sign-in.

### Phase 4.2 — Mock session and protected navigation

- Development-only mock session (in-memory or simple local state).
- Unauthenticated users are kept on the sign-in screen; sign-in grants access to the tabs.
- Keep mock authentication isolated from future Better Auth integration (no shared shape assumptions beyond a minimal session object).

### Phase 4.3 — Static profile tab

- Replace the Profile tab placeholder with a static mock profile screen: avatar, name, email, and a mock sign-out action returning to sign-in.
- No settings screens — the `settings/*` placeholder routes are removed from the route surface.

**Acceptance:** Sign-in and mock sign-up with validation work, the mock session gates the tabs, and the profile tab shows a static profile with working mock sign-out — all without a backend.

---

## Stage 5 — Mock Data Foundation

### Phase 5.1 — Domain types and fixtures

- Implement application, company, timeline-event, and profile types.
- Create realistic fixtures: company records, applications covering all four statuses, timeline events associated with the relevant applications, and a profile fixture.

### Phase 5.2 — Repository interfaces and mock repositories

- Define application, company, and profile repository contracts.
- Implement mock CRUD methods, retrieval, and queries (search/filter/sort).
- Ensure UI features access repositories rather than importing fixture arrays.

**Acceptance:** All UI features can retrieve and update mock data through repository interfaces.

---

## Stage 6 — Home Dashboard

Reference: First screen in the supplied design.

### Phase 6.1 — Dashboard layout and metrics

- Header: greeting, user name, avatar, notification icon.
- Metric cards: total, applied, interview, offer counts — **derived from application records, never hardcoded**.
- Recent applications with company logos, job titles, and status badges.
- Add-application action connected to the add-application route.

### Phase 6.2 — Activity chart and data integration

- Application activity chart with seven-day and thirty-day period filters.
- Connect all dashboard components to mock repository data; recent applications update after mutations.

**Acceptance:** Metrics reflect actual mock application records, the chart responds to its selected period, and all navigation actions work.

---

## Stage 7 — Applications and Companies Screens

References: Second through sixth screens in the supplied design. Applications have no edit screen — the detail screen is read-only apart from status updates.

### Phase 7.1 — Applications list

- Header with title, subtitle, and add action.
- Search by job title and company.
- Status filters: All / Applied / Interview / Offer / Rejected.
- Sorting: Most Recent / Oldest.
- Application cards: logo, job title, company, work arrangement, employment type, application date, status.
- Connect search, filters, sorting, and list rendering to mock repositories.

### Phase 7.2 — Add application form

- Job title, company selector (with add-new-company action), location, work type, employment type, job URL, application date, status, notes.
- Validate required fields, URLs, and dates; connect the form to the mock application repository.

### Phase 7.3 — Application detail and status update

- Detail layout: logo, job title, company, status, location, salary, application date, notes, quick links.
- Chronological timeline component with appropriate icons and states.
- Status update interaction: the mock repository must update the application **and** append a timeline event together (atomic in the mock layer; historical events are never deleted).

### Phase 7.4 — Delete and empty states

- Delete with confirmation dialog and mock deletion.
- Empty states: no applications, no search results, no applications for a selected status.

**Acceptance:**

The application workflow works with mock data:

Create → List → Search → Filter → Detail → Update Status → Timeline → Delete.

### Phase 7.5 — Companies list

- Header with title, subtitle, and add action.
- Search by company name.
- Company cards/grid: logo, name, application count, last application date.
- Empty states: no companies, no search results.

### Phase 7.6 — Add and edit company

- Company form: name, website, location, notes; validation of required fields.
- Create via the mock company repository; edit reuses the form with prefilled values.

### Phase 7.7 — Company detail

- Detail layout: logo, name, website, application count, interview count, about section.
- Related applications displayed for the selected company.
- Delete with confirmation and safe behavior for companies that have related applications.

**Acceptance (companies):** Company creation, editing, search, details, and application relationships work with mock data.

---

# PART B — NEON BACKEND DEVELOPMENT

Do not begin Part B until Part A is complete. Part B is intentionally compact: the mock app is the product demo, the backend proves the swap works end to end. Object Storage is used solely for profile avatars; no Realtime, no AI Gateway.

## Stage 8 — Neon Foundation and Authentication

### Phase 8.1 — Neon setup

- Connect Neon MCP and verify the connection (account, projects, services).
- Create or select the Neon project and region; create a development branch separate from production.

### Phase 8.2 — Database schema and migrations

- Configure Drizzle ORM and connectivity for the Neon Functions runtime.
- Define tables for profiles, companies, applications, and application events (foreign keys, ownership, constraints, indexes).
- Create versioned migrations and apply them to the development branch.
- Keep database credentials and secrets server-side; establish Zod request/response validation.

### Phase 8.3 — Better Auth (email/password)

- Enable Managed Better Auth; verify the Expo/React Native client, session transport, and secure persistence.
- Implement registration, sign-in, sign-out, and session persistence across app restarts.
- Replace mock authentication with real session-based route protection.

**Acceptance:** The Neon environment is operational, migrations are reproducible, and email/password authentication replaces the mock session without disturbing the UI.

---

## Stage 9 — Real Data and Release

### Phase 9.1 — Backend APIs

Implement Neon Function APIs scoped to the authenticated user:

- Companies: list, detail, create, update, delete (safe behavior when applications reference a company).
- Applications: list, detail, create, update, delete; search, status filtering, and sorting.
- Timeline: retrieve and create application events.
- Dashboard: application totals and activity calculations.
- Atomic status updates: application status change and timeline event append in one transaction.

### Phase 9.2 — Swap mock repositories

- Create Neon implementations of the existing repository interfaces and replace the mock repositories behind them — no UI rewrites.
- Remove development mock authentication and the mock fixtures from the running app.
- Verify every screen still behaves per its existing design and interaction contracts.

### Phase 9.3 — Profile avatar upload (Neon Object Storage)

- Configure Neon Object Storage; define the bucket/resource for profile images.
- Authorized upload: only the authenticated user can upload their own avatar (server-side authorization, secure upload operation).
- Authorized download: avatars are accessible to their owner per storage rules; serve via URLs that do not expose credentials.
- Integrate avatar upload into the profile tab: pick an image, upload, replace the mock avatar, and update the profile record.
- Cleanup: deleting an avatar (or account) removes the obsolete file from storage.

**Acceptance:** Avatar upload and access are secure, functional, and scoped to the authenticated user.

### Phase 9.4 — Quality gate and release builds

- Security and cross-user testing: users cannot access another user's companies, applications, or notes.
- Network failure behavior: offline, slow, and interrupted connections handled gracefully.
- Full regression walk of all user journeys; TypeScript and lint clean.
- Create iOS and Android release builds.

**Acceptance:** All core screens use real Neon data while preserving the completed design, and the app is buildable for release.

---

# 3. Definition of Done

Every implementation phase must satisfy the following:

1. The requested feature works.
2. Existing completed features still work.
3. TypeScript checks pass.
4. Relevant lint checks pass.
5. Validation and error states are handled.
6. No unnecessary dependencies are introduced.
7. No unrelated screens are modified.
8. The implementation follows the project constitution.
9. The result is reviewed before moving to the next phase.

# 4. Final Development Sequence

```text
PART A — UI FIRST (Stages 0–7)

Expo Foundation          ✅ Stage 0
    |
Design System            ✅ Stage 1
    |
Shared Components        ✅ Stage 2
    |
Navigation & App Shell   ✅ Stage 3
    |
Auth (Mock) + Profile Placeholder  — Stage 4
    |
Mock Data Architecture   — Stage 5
    |
Dashboard                — Stage 6
    |
Applications             — Stage 7
    |
    v
COMPLETE UI PROTOTYPE

PART B — BACKEND (Stages 8–9)

Neon Setup, Schema & Migrations  — Stage 8
    |
Better Auth (Email/Password)     — Stage 8
    |
Backend APIs                     — Stage 9
    |
Swap Mock Repositories           — Stage 9
    |
Quality Gate & Release Builds    — Stage 9
    |
    v
RELEASE-READY PORTFOLIO APP
```

The UI milestone is a hard boundary: do not start Part B early just because individual screens are ready.
