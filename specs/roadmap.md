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

## Stage 4 — Authentication UI

Authentication is visual and simulated at this stage.

### Phase 4.1 — Sign-in screen

Implement:

- Welcome illustration or graphic.
- Email input.
- Password input.
- Password visibility toggle.
- Forgot password link.
- Sign-in button.
- Google sign-in button.
- Apple sign-in button.
- Sign-up navigation.

### Phase 4.2 — Sign-in validation

Add required-field and email-format validation.

Simulate successful sign-in through a development-only mock session.

### Phase 4.3 — Sign-up screen

Implement:

- Full name.
- Email.
- Password.
- Confirm password.
- Terms acknowledgement.
- Sign-up action.
- Sign-in navigation.

### Phase 4.4 — Sign-up validation

Implement field validation and password matching.

### Phase 4.5 — Forgot-password screen

Implement:

- Email input.
- Submit action.
- Simulated confirmation state.
- Return-to-login navigation.

### Phase 4.6 — Mock authentication flow

Allow developers to enter the authenticated app without a real account.

Keep mock authentication isolated from future Better Auth integration.

**Acceptance:** Authentication screens and navigation are complete and functional without a backend.

---

## Stage 5 — Mock Data Foundation

### Phase 5.1 — Define domain types

Implement application, company, event, and profile types.

### Phase 5.2 — Create company fixtures

Add realistic company records and logos.

### Phase 5.3 — Create application fixtures

Add realistic applications covering all four statuses.

### Phase 5.4 — Create timeline fixtures

Associate timeline events with the relevant applications.

### Phase 5.5 — Create profile fixtures

Add realistic user profile and preference data.

### Phase 5.6 — Create repository interfaces

Define application, company, and profile repository contracts.

### Phase 5.7 — Implement mock repositories

Implement mock CRUD methods and data retrieval.

### Phase 5.8 — Add mock repository selection

Ensure UI features access repositories rather than importing fixture arrays.

**Acceptance:** All UI features can retrieve and update mock data through repository interfaces.

---

## Stage 6 — Home Dashboard

Reference: First screen in the supplied design.

### Phase 6.1 — Dashboard header

Implement:

- Greeting.
- User name.
- Avatar.
- Notification icon.

### Phase 6.2 — Metric cards

Implement:

- Total applications.
- Applied applications.
- Interviews.
- Offers.

### Phase 6.3 — Activity chart

Implement the application activity chart.

### Phase 6.4 — Activity filters

Implement:

- Seven-day view.
- Thirty-day view.

### Phase 6.5 — Recent applications

Display recent application cards with company logos, job titles, and status badges.

### Phase 6.6 — Add application action

Connect the dashboard action to the add-application route.

### Phase 6.7 — Dashboard data integration

Connect all dashboard components to mock repository data.

**Acceptance:**

- Metrics reflect actual mock application records.
- Activity chart responds to its selected period.
- Recent applications update after mutations.
- All navigation actions work.

---

## Stage 7 — Applications Screens

Reference: Second, third, and fourth screens in the supplied design.

### Phase 7.1 — Applications header

Implement page title, subtitle, and add action.

### Phase 7.2 — Search interface

Implement search by job title and company.

### Phase 7.3 — Status filters

Implement:

- All.
- Applied.
- Interview.
- Offer.
- Rejected.

### Phase 7.4 — Sorting

Implement:

- Most Recent.
- Oldest.

Additional sorting options can be considered later.

### Phase 7.5 — Application cards

Display:

- Company logo.
- Job title.
- Company name.
- Work arrangement.
- Employment type.
- Application date.
- Status.

### Phase 7.6 — Applications list integration

Connect search, filters, sorting, and list rendering to mock repositories.

### Phase 7.7 — Add application form layout

Implement:

- Job title.
- Company selector.
- Add-new-company action.
- Location.
- Work type.
- Employment type.
- Job URL.
- Application date.
- Status.
- Notes.

### Phase 7.8 — Form validation

Validate required fields, URLs, dates, and salary values if provided.

### Phase 7.9 — Application creation

Connect the form to the mock application repository.

### Phase 7.10 — Application detail layout

Implement:

- Company logo.
- Job title.
- Company.
- Status.
- Location.
- Salary.
- Application date.
- Timeline.
- Notes.
- Quick links.

### Phase 7.11 — Timeline component

Implement chronological timeline events with appropriate icons and states.

### Phase 7.12 — Status update interaction

Implement the status update interface.

The mock repository must update the application and append a timeline event together.

### Phase 7.13 — Edit application

Reuse the add-application form with prefilled values.

### Phase 7.14 — Delete application

Implement confirmation and mock deletion.

### Phase 7.15 — Application empty states

Implement:

- No applications.
- No search results.
- No applications for a selected status.

**Acceptance:**

The entire application workflow works with mock data:

Create → List → Search → Filter → Detail → Edit → Update Status → Timeline → Delete.

---

## Stage 8 — Companies Screens

Reference: Fifth and sixth screens in the supplied design.

### Phase 8.1 — Companies header

Implement title, subtitle, and add action.

### Phase 8.2 — Company search

Implement search by company name.

### Phase 8.3 — Company cards/grid

Display:

- Company logo.
- Company name.
- Application count.
- Last application date.

### Phase 8.4 — Add company form

Implement:

- Company name.
- Website.
- Location.
- Notes.

### Phase 8.5 — Company creation

Connect the form to the mock company repository.

### Phase 8.6 — Company detail screen

Implement:

- Company logo.
- Name.
- Website.
- Application count.
- Interview count.
- Recent applications.
- About section.

### Phase 8.7 — Related applications

Display applications associated with the selected company.

### Phase 8.8 — Edit company

Implement editable company information.

### Phase 8.9 — Delete company

Implement confirmation and safe behavior for companies with related applications.

### Phase 8.10 — Empty states

Implement empty companies and search-result states.

**Acceptance:** Company creation, editing, search, details, and application relationships work with mock data.

---

## Stage 9 — Profile and Settings

Reference: Seventh screen in the supplied design.

### Phase 9.1 — Profile overview

Implement:

- Avatar.
- Full name.
- Email.
- Edit profile action.

### Phase 9.2 — Account settings

Implement navigation for:

- Personal information.
- Change password.
- Notification preferences.

### Phase 9.3 — Personal information screen

Implement:

- Full name.
- Email display/edit behavior as appropriate.
- Profile information.
- Avatar interface.

### Phase 9.4 — Change password screen

Implement:

- Current password.
- New password.
- Confirm password.
- Validation.

Password changes must remain simulated.

### Phase 9.5 — Notification preferences

Implement notification toggles and descriptions.

### Phase 9.6 — App preferences

Implement:

- Theme.
- Default application status.
- Date format.

### Phase 9.7 — Data management

Implement:

- Export applications.
- Delete account.

### Phase 9.8 — Destructive action confirmation

Add confirmation dialogs for destructive actions.

### Phase 9.9 — Mock profile integration

Connect editable fields and preferences to mock profile state.

**Acceptance:** Profile and settings screens are complete and their local interactions work.

---

## Stage 10 — UI Integration and Mock Functionality

This stage connects the previously implemented screens into one coherent prototype.

### Phase 10.1 — Application consistency

Verify that application data remains consistent across:

- Dashboard.
- Applications list.
- Application details.
- Company details.
- Timeline.

### Phase 10.2 — Company consistency

Verify that company changes are reflected in related application screens.

### Phase 10.3 — Dashboard calculations

Verify total, applied, interview, and offer counts.

### Phase 10.4 — Activity calculations

Verify seven-day and thirty-day chart data.

### Phase 10.5 — Search and filtering

Test combinations of search, filters, and sorting.

### Phase 10.6 — Navigation integration

Verify all navigation paths and back actions.

### Phase 10.7 — Mock persistence

If local development persistence is required, implement it without changing repository contracts.

### Phase 10.8 — Error and loading states

Verify consistent feedback across all data-driven screens.

**Acceptance:** The complete prototype works as one application rather than a collection of independent screens.

---

## Stage 11 — UI Quality Assurance

### Phase 11.1 — Visual review

Compare every implemented screen against the supplied reference.

### Phase 11.2 — Design consistency

Verify colors, typography, spacing, card styles, icons, and component variants.

### Phase 11.3 — Navigation testing

Test every screen transition.

### Phase 11.4 — Form testing

Test valid and invalid input.

### Phase 11.5 — Interaction testing

Test every button, toggle, selector, modal, and action.

### Phase 11.6 — Responsive testing

Test different screen sizes and orientations where supported.

### Phase 11.7 — Accessibility review

Review touch targets, labels, contrast, and font scaling.

### Phase 11.8 — TypeScript and lint checks

Resolve all relevant errors.

### Phase 11.9 — Regression testing

Verify previously completed screens after each major change.

**Acceptance: UI milestone complete.**

The application must be demonstrable without a real backend.

---

# PART B — NEON BACKEND DEVELOPMENT

Do not begin Part B until Part A is complete.

## Stage 12 — Neon MCP and Environment Setup

### Phase 12.1 — Review Neon documentation

Review current documentation for:

- Neon MCP.
- Neon Postgres.
- Managed Better Auth.
- Neon Functions.
- Object Storage.
- Realtime.
- AI Gateway.

### Phase 12.2 — Connect Neon MCP

Configure Neon MCP in the selected AI coding environment.

### Phase 12.3 — Verify MCP connection

Inspect the connected account and available projects.

### Phase 12.4 — Create or select Neon project

Choose the project and region.

### Phase 12.5 — Create development branch

Keep development separate from production.

### Phase 12.6 — Verify available services

Confirm the current availability and configuration of the required Neon services.

**Acceptance:** The coding agent can safely inspect the intended Neon development environment.

---

## Stage 13 — Database and Backend Foundation

### Phase 13.1 — Define database schema

Prepare tables for:

- Profiles.
- Companies.
- Applications.
- Application events.

### Phase 13.2 — Configure Drizzle

Configure ORM and database connectivity for the selected Neon Functions runtime.

### Phase 13.3 — Create initial migrations

Create versioned database migrations.

### Phase 13.4 — Apply development migrations

Apply migrations to the development branch.

### Phase 13.5 — Verify relationships

Test foreign keys, ownership, constraints, and indexes.

### Phase 13.6 — Configure Neon Functions

Create a basic health-check Function.

### Phase 13.7 — Configure environment variables

Keep database credentials and service secrets on the server.

### Phase 13.8 — Implement API validation

Establish Zod request and response schemas.

**Acceptance:** The backend foundation is operational and database migrations are reproducible.

---

## Stage 14 — Better Auth Integration

### Phase 14.1 — Enable Managed Better Auth

Configure authentication in the Neon project.

### Phase 14.2 — Verify native integration requirements

Confirm the supported Expo/React Native authentication client, session transport, deep linking, and secure persistence.

### Phase 14.3 — Configure email/password authentication

Implement registration and sign-in.

### Phase 14.4 — Implement password recovery

Connect the existing forgot-password screen.

### Phase 14.5 — Implement sign-out

Add session termination.

### Phase 14.6 — Implement session persistence

Support app restarts and session expiration.

### Phase 14.7 — Configure social authentication

Add Google and Apple authentication if enabled for release.

### Phase 14.8 — Implement protected navigation

Replace mock authentication with real session-based route protection.

### Phase 14.9 — Test authentication

Test registration, login, logout, recovery, and invalid sessions.

**Acceptance:** Authentication is fully functional without disturbing the completed UI.

---

## Stage 15 — Backend API Implementation

### Phase 15.1 — Implement profile APIs

Create profile read/update endpoints.

### Phase 15.2 — Implement company APIs

Create:

- List companies.
- Get company details.
- Create company.
- Update company.
- Delete company.

### Phase 15.3 — Implement application APIs

Create:

- List applications.
- Get application details.
- Create application.
- Update application.
- Delete application.

### Phase 15.4 — Implement search and filtering

Support search, status filtering, and sorting.

### Phase 15.5 — Implement timeline APIs

Create and retrieve application events.

### Phase 15.6 — Implement atomic status updates

Update the application status and append the timeline event within one transaction.

### Phase 15.7 — Implement dashboard APIs

Calculate application totals and activity.

### Phase 15.8 — Implement pagination

Add pagination where appropriate.

### Phase 15.9 — Implement authorization checks

Ensure every operation is scoped to the authenticated user.

**Acceptance:** All core APIs work with real Neon data.

---

## Stage 16 — Replace Mock Repositories

### Phase 16.1 — Implement Neon repositories

Create implementations for the existing repository interfaces.

### Phase 16.2 — Connect authentication context

Attach the appropriate authenticated session to protected API requests.

### Phase 16.3 — Replace application mock repository

Connect applications to Neon Functions.

### Phase 16.4 — Replace company mock repository

Connect companies to Neon Functions.

### Phase 16.5 — Replace profile mock repository

Connect profile information and preferences.

### Phase 16.6 — Replace dashboard mock data

Connect dashboard calculations to real backend data.

### Phase 16.7 — Remove development mock authentication

Use real Better Auth sessions.

### Phase 16.8 — Verify UI behavior

Confirm that the existing screens work without UI rewrites.

**Acceptance:** All core screens use real data while preserving their existing design and interaction contracts.

---

## Stage 17 — Neon Object Storage

### Phase 17.1 — Define storage requirements

Decide which files require persistent storage.

### Phase 17.2 — Configure Object Storage

Set up the required storage resources.

### Phase 17.3 — Implement authorized upload

Create secure upload operations.

### Phase 17.4 — Implement authorized download

Ensure private files are accessible only to their owners.

### Phase 17.5 — Integrate profile avatars

Replace mock avatar handling.

### Phase 17.6 — Add cleanup behavior

Remove obsolete files when appropriate.

**Acceptance:** File uploads and access are secure and functional.

---

## Stage 18 — Neon Realtime

### Phase 18.1 — Define realtime use cases

Identify screens that genuinely benefit from live updates.

### Phase 18.2 — Verify current Neon Realtime capabilities

Check query subscription support, client compatibility, authentication, and operational limits.

### Phase 18.3 — Implement a test subscription

Test live SQL query updates.

### Phase 18.4 — Integrate relevant screens

Add subscriptions only where they provide measurable value.

### Phase 18.5 — Add reconnect behavior

Handle disconnections and stale data.

**Acceptance:** Realtime updates work without breaking normal API/cache behavior.

---

## Stage 19 — Neon AI Gateway

AI is an optional product enhancement, not an MVP requirement.

### Phase 19.1 — Select one AI use case

Choose a feature that solves a genuine user problem.

### Phase 19.2 — Define AI request contracts

Define inputs, outputs, validation, and error handling.

### Phase 19.3 — Configure AI Gateway

Enable the required Neon AI Gateway configuration.

### Phase 19.4 — Implement server-side model calls

Call the model through a Neon Function.

### Phase 19.5 — Add usage controls

Implement rate limits, request limits, and cost controls.

### Phase 19.6 — Integrate the mobile UI

Connect the approved AI feature.

**Acceptance:** AI features work securely without exposing provider credentials.

---

## Stage 20 — Production Readiness

### Phase 20.1 — Security audit

Review authentication, authorization, database access, storage access, and secrets.

### Phase 20.2 — Cross-user testing

Verify users cannot access another user's companies, applications, notes, or files.

### Phase 20.3 — Database integrity testing

Verify constraints, transactions, migrations, and data consistency.

### Phase 20.4 — Performance review

Review API latency, database queries, pagination, and mobile rendering.

### Phase 20.5 — Network failure testing

Test offline, slow, and interrupted connections.

### Phase 20.6 — Production environment setup

Separate development and production configuration.

### Phase 20.7 — Release builds

Create iOS and Android release builds.

### Phase 20.8 — Final regression testing

Verify all major user journeys.

### Phase 20.9 — Store preparation

Prepare screenshots, metadata, privacy disclosures, and account deletion requirements.

### Phase 20.10 — Release

Prepare and publish the production release.

**Acceptance:** The application is ready for public launch.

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
PART A — UI FIRST

Expo Foundation
    |
Design System
    |
Shared Components
    |
Navigation
    |
Authentication UI
    |
Mock Data Architecture
    |
Dashboard
    |
Applications
    |
Companies
    |
Profile & Settings
    |
Mock Functionality
    |
UI Quality Assurance
    |
    v
COMPLETE UI PROTOTYPE

PART B — BACKEND

Neon MCP
    |
Neon Project & Branch
    |
Database & Migrations
    |
Better Auth
    |
Neon Functions
    |
Real API Repositories
    |
Object Storage
    |
Realtime
    |
AI Gateway (if required)
    |
Security & Testing
    |
Production Release
```

The UI milestone is a hard boundary: do not start Part B early just because individual screens are ready.
