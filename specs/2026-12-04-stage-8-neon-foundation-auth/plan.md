# Stage 8 — Neon Foundation and Authentication: Implementation Plan

> Stage: 8 (Part B) · Date: 2026-12-04 · Branch: `feature/stage-8-neon-foundation-auth`
>
> Companion docs: `requirements.md` (scope, dependencies, decisions D1–D7) · `validation.md` (merge gate)
>
> Rules in force: one group at a time; read mission/tech-stack/roadmap before each group; run `npx tsc --noEmit` + `npx expo lint` after meaningful changes; keep the app runnable; update `specs/progress.md` after every completed group; commit tags shown per group.

## Group 1 — Branch and working-tree fold-in (`chore(8.1):` + `docs(8.0):`)

1. Create branch `feature/stage-8-neon-foundation-auth` from `master`.
2. Fold in the uncommitted Neon-init artifacts (user decision, requirements §3): commit `neon.ts`, `package.json`, `package-lock.json`, `.gitignore` (`.neon` entry) as one commit. Leave `.claude/settings.json` uncommitted.
3. Commit this planning package (`plan.md`, `requirements.md`, `validation.md`) as `docs(8.0):`.

**Verify:** `git status` clean apart from `.claude/settings.json`; `git log` shows both commits; master untouched.

## Group 2 — Phase 8.1: Neon project setup (`feat(8.1):`)

1. Verify the Neon MCP connection: list account, projects, and services; confirm which tools this MCP version supports before relying on any operation (tech-stack §10 rule 10).
2. Review `neon.ts` (currently `auth: false`): confirm branch policy (default branch = production defaults; non-default branches auto-expire at 7d — evaluate whether a longer TTL dev branch is needed for Stage 8–9 work and amend if so).
3. Create or select the Neon project; record region choice. If creating: name it for the job-app-tracker.
4. Create the development branch, separate from the production/default branch. Record project id and branch names in `specs/progress.md` §7 notes.
5. Confirm `auth: false` in `neon.ts` is correct for now — Managed Better Auth provisioning happens in Group 6.

**Verify:** MCP reports the project + dev branch; the connection is confirmed; project/branch ids recorded. No destructive operations performed (MCP rule 6).

## Group 3 — Phase 8.2a: Drizzle tooling and environment (`feat(8.2):`)

1. Check the Neon Functions runtime documentation (neon-functions skill) for the supported database driver; choose between `@neondatabase/serverless` and node-postgres per D4. Install Drizzle ORM, drizzle-kit, the chosen driver, and Zod (already installed for the app) with `npx expo install`-compatible versioning where packages straddle app and backend.
2. Create the `backend/` skeleton per tech-stack §3: `backend/db/schema/`, `backend/db/migrations/`, `backend/lib/{auth,validation}/`, `backend/types/`. Only what Phase 8.2 needs — empty `functions/` subfolders wait for Stage 9.
3. Server-side env layout (D3): connection string and future auth secrets in server-side env config only; a committed `.env.example` with no real values; mobile `.env` untouched and still connection-string-free.
4. `drizzle.config.ts` pointed at the development branch connection (via env var, never a literal).

**Verify:** TypeScript strict passes for the new files; no credentials in any tracked file (grep for connection-string patterns); app still boots (backend additions must not affect the Expo bundle).

## Group 4 — Phase 8.2b: Schema and migrations (`feat(8.2):`)

1. If Managed Better Auth is provisioned early (allowed after Group 2), inspect its user table via MCP (`describe_table_schema`) first; otherwise finalize `user_id` typing per the Better Auth docs — it must match one consistent type (D-decision, tech-stack §7).
2. Define the Drizzle schema in `backend/db/schema/` for the four tables (tech-stack §7):
   - `profiles` — id, full_name, avatar_key, theme, date_format, notification_preferences, timestamps.
   - `companies` — id, user_id, name, website_url, location, logo_key, notes, timestamps.
   - `applications` — id, user_id, company_id, job_title, location, work_type, employment_type, salary_min/max/currency, job_url, applied_at, status, notes, timestamps.
   - `application_events` — id, user_id, application_id, event_type, title, description, occurred_at, created_at.
   - UUIDs for domain ids; FKs (`applications.company_id → companies.id`, `application_events.application_id → applications.id`); ownership FKs on `user_id`; CHECK/enum constraints for status, work_type, employment_type; indexes on user_id, company_id, application_id, status, applied_at; consistent timestamp policy; no derived dashboard columns (tech-stack §7).
3. Generate versioned migrations with Drizzle Kit; review the generated SQL before applying (MCP rule 5).
4. Apply to the development branch only (D5); verify via MCP `get_database_tables` / `describe_table_schema`.

**Verify:** tables + constraints + indexes match the schema definition on the dev branch; migrations reproduce from a fresh branch (apply twice across branches if cheap); typecheck/lint clean.

## Group 5 — Phase 8.2c: Zod validation layer (`feat(8.2):`)

1. Create `backend/lib/validation/` Zod schemas for the request/response contracts the Stage 9 APIs will need (create/update application, create/update company, status update, event create, profile read), mirroring the app's `src/features/*/schemas.ts` idiom (same enum values from `src/types`).
2. Keep app-side and backend-side schemas in sync by importing the shared enum unions from `src/types` where the backend can import from the app source (or duplicating deliberately with a sync note if the backend workspace cannot reach `src/` — record which in §7 of progress.md).
3. No API handlers yet — this is contract groundwork only (Stage 9 owns endpoints).

**Verify:** typecheck/lint/format clean; schemas compile standalone; no unused exported handlers.

## Group 6 — Phase 8.3: Managed Better Auth (`feat(8.3):`)

1. Read the current Neon Managed Better Auth + Better Auth Expo/RN documentation (neon-auth skill) before implementing — verify the Expo client package, session transport, and secure persistence story (roadmap Phase 8.3; tech-stack §8 explicitly forbids assuming browser behavior).
2. Provision Managed Better Auth on the project (update `neon.ts` auth flag if the tooling expects it) and reconcile the auth user id type with Group 4's `user_id` columns.
3. Implement registration, sign-in, sign-out with the verified Expo client; session persistence via Expo SecureStore (tech-stack §2.1); handle session expiration.
4. Replace the mock session: a real session hook exposing the same minimal shape as `MockSession` (D2) — swap `useMockSession` consumers (`src/app/index.tsx`, `(tabs)/_layout.tsx`, `(tabs)/home.tsx`, `(tabs)/profile.tsx`) to it without changing the screens' markup or visuals. Keep `src/features/auth/mock-session.tsx` removed or quarantined as dev-only per what the diff shows cleanest.
5. Prove session persistence across app restarts and that unauthenticated users land on sign-in (the existing guards stay intact).
6. Real data does **not** flow yet — screens still read mock repositories (D1).

**Verify:** register → sign-in → tabs; sign-out → sign-in screen; restart keeps the session; route-guard bundles contain the real session hook; sign-in/sign-up/profile visuals unchanged (diff check); typecheck/lint/format clean.

## Group 7 — Stage closeout (`docs(8.x):`)

1. Full gate: `npx tsc --noEmit`, `npx expo lint`, `npx prettier --check src specs`.
2. Run every check in `validation.md`; record evidence in `specs/progress.md` §6.
3. Update `specs/progress.md`: Stage 8 → Completed (only if the gate passes), §5 tracker, §6 closeout entry, §7 decisions, §11 summary → next action: plan Stage 9.
4. Open the PR (merge only after validation.md is fully green).

**Verify:** `validation.md` every box checked; PR description roll-up per group.
