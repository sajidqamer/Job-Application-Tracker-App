# Stage 8 — Neon Foundation and Authentication: Validation & Merge Gate

> Stage: 8 (Part B) · Date: 2026-12-04 · Branch: `feature/stage-8-neon-foundation-auth`
>
> Roadmap acceptance: "The Neon environment is operational, migrations are reproducible, and email/password authentication replaces the mock session without disturbing the UI."
>
> Every item must pass before the PR merges. Record evidence in `specs/progress.md` §6.

## 1. Neon environment operational (Phase 8.1)

- [ ] Neon MCP connection verified against the account (projects, services listed).
- [ ] Neon project exists/selected; region recorded in progress.md.
- [ ] Development branch created, separate from the production/default branch.
- [ ] No destructive operations were run against the default branch (MCP rules 5–6 held: SQL and migrations reviewed before execution).
- [ ] Project id + branch names recorded in `specs/progress.md` §7.

## 2. Schema and migrations reproducible (Phase 8.2)

- [ ] Drizzle schema defines `profiles`, `companies`, `applications`, `application_events` exactly per tech-stack §7 (columns, UUID domain ids, consistent Better Auth-matching `user_id` type, FKs, enum/CHECK constraints, indexes).
- [ ] Versioned migrations are committed to git (Drizzle Kit output under `backend/db/migrations/`).
- [ ] Migrations applied to the development branch and verified via MCP table inspection (tables, constraints, indexes present).
- [ ] Reproducibility proven: migrations apply cleanly to a second fresh branch (or documented equivalent evidence).
- [ ] No credentials in tracked files — grep for connection-string/token patterns over the diff is clean; `.env.example` contains no real values; the mobile app has no connection string anywhere.
- [ ] Status-update atomicity is supported by the schema (constraints in place; actual transaction exercised in Stage 9).
- [ ] No derived dashboard count columns exist (tech-stack §7 rule).

## 3. Zod validation layer (Phase 8.2)

- [ ] `backend/lib/validation/` schemas cover the Stage 9 contracts (application create/update, company create/update, status update, event create, profile) with enum values matching `src/types`.
- [ ] Enum-value sync between app schemas and backend schemas is achieved by shared import or is documented as a deliberate duplication with a sync note in progress.md §7.
- [ ] Typecheck and lint pass for the backend files.

## 4. Authentication replaces the mock session (Phase 8.3)

- [ ] Current Neon Managed Better Auth / Better Auth Expo docs were consulted before implementation (evidence: decision note in progress.md §7).
- [ ] Registration (sign-up) works end to end against Managed Better Auth.
- [ ] Sign-in works with a registered email/password; wrong credentials produce a handled error (no crash).
- [ ] Sign-out returns the user to sign-in and the tabs are unreachable while unauthenticated (root redirect + `(tabs)` guard still active).
- [ ] Session persists across a full app restart (SecureStore); session expiration is handled without crashing.
- [ ] `src/features/auth/mock-session.tsx` is removed or fully dev-quarantined; no screen imports it.
- [ ] The real session hook exposes the same minimal shape as `MockSession` (D2) — the diff on `src/app/(auth)/*`, `(tabs)/home.tsx`, `(tabs)/profile.tsx` shows no markup/visual changes, only the session hook swap.
- [ ] Screens still render mock data (D1 — repository swap is Phase 9.2, not this stage).

## 5. Project-wide quality gate

- [ ] `npx tsc --noEmit` — clean.
- [ ] `npx expo lint` — clean.
- [ ] `npx prettier --check src specs` — clean.
- [ ] App boots and the route walk passes: `/`, `/sign-in`, `/sign-up`, `/home`, `/applications`, `/companies`, `/profile` (web render HTTP 200 + Android entry bundle compiles; per-session fallback per the §8 no-emulator note).
- [ ] DoD 6 (no unnecessary dependencies): `master...HEAD` package.json diff contains only the Neon-fold-in packages plus the Group 3 Drizzle/driver additions, each justified in progress.md §7.
- [ ] DoD 7 (no unrelated screens modified): `master...HEAD` diff touches no screen under `src/app/` except the session-hook swaps listed in §4, and no file under `src/components/`.

## 6. Merge readiness

- [ ] All boxes above checked with evidence recorded in `specs/progress.md`.
- [ ] `specs/progress.md` updated: Stage 8 row + §5 tracker + §6 closeout entry + §7 decisions.
- [ ] PR opened with a per-group roll-up; merge only after this file is fully green.
