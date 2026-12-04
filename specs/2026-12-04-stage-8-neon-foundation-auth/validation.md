# Stage 8 — Neon Foundation and Authentication: Validation & Merge Gate

> Stage: 8 (Part B) · Date: 2026-12-04 · Branch: `feature/stage-8-neon-foundation-auth`
>
> Roadmap acceptance: "The Neon environment is operational, migrations are reproducible, and email/password authentication replaces the mock session without disturbing the UI."
>
> Every item must pass before the PR merges. Record evidence in `specs/progress.md` §6.

## 1. Neon environment operational (Phase 8.1)

- [x] Neon MCP connection verified against the account (projects, services listed). _(Group 2 — org `org-shiny-flower-94591797`, four projects listed; capability inventory per tech-stack §10 rule 10)_
- [x] Neon project exists/selected; region recorded in progress.md. _(JobApplicationTrackerApp `long-mode-19375645`, `aws-us-east-2`, PG 18)_
- [x] Development branch created, separate from the production/default branch. _(`development` `br-royal-sky-beo81k44` from `production` `br-autumn-term-bem47k79`, TTL 30d)_
- [x] No destructive operations were run against the default branch (MCP rules 5–6 held: SQL and migrations reviewed before execution). _(all SQL/migrations reviewed before apply; scratch `migration-check` branch created+deleted for the reproducibility proof)_
- [x] Project id + branch names recorded in `specs/progress.md` §7/§4.

## 2. Schema and migrations reproducible (Phase 8.2)

- [x] Drizzle schema defines `profiles`, `companies`, `applications`, `application_events` exactly per tech-stack §7 (columns, UUID domain ids, consistent Better Auth-matching `user_id` type, FKs, enum/CHECK constraints, indexes). _(Group 4 — verified via MCP `describe_table_schema`; composite ownership FKs; `user_id` text)_
- [x] Versioned migrations are committed to git (Drizzle Kit output under `backend/db/migrations/`). _(`0000_past_tag.sql` + `0001_rare_sumo.sql` with journals/snapshots)_
- [x] Migrations applied to the development branch and verified via MCP table inspection (tables, constraints, indexes present). _(Group 4 for the domain tables; Group 6 for the Better Auth tables — 32 constraint rows inspected)_
- [x] Reproducibility proven: migrations apply cleanly to a second fresh branch (or documented equivalent evidence). _(Group 4: scratch `migration-check` branch from `production` — 4 tables created, branch deleted after)_
- [x] No credentials in tracked files — grep for connection-string/token patterns over the diff is clean; `.env.example` contains no real values; the mobile app has no connection string anywhere. _(re-run at closeout: `git grep postgresql://|neon\.tech|npg_` clean outside spec prose; connection strings live only in gitignored `backend/.env*`)_
- [x] Status-update atomicity is supported by the schema (constraints in place; actual transaction exercised in Stage 9). _(single-row status column + composite FKs; transaction in Phase 9.1)_
- [x] No derived dashboard count columns exist (tech-stack §7 rule). _(Group 4 schema review)_

## 3. Zod validation layer (Phase 8.2)

- [x] `backend/lib/validation/` schemas cover the Stage 9 contracts (application create/update, company create/update, status update, event create, profile) with enum values matching `src/types`. _(Group 5 — pgEnums verified to match `src/types` value lists; ~20-assertion runtime smoke, removed after the run)_
- [x] Enum-value sync between app schemas and backend schemas is achieved by shared import or is documented as a deliberate duplication with a sync note in progress.md §7. _(shared import from `src/features/applications/options.ts`; only the theme literal is `satisfies`-checked duplication — §7)_
- [x] Typecheck and lint pass for the backend files. _(re-run at closeout: full gate clean)_

## 4. Authentication replaces the mock session (Phase 8.3)

> Delivered as **self-managed Better Auth on the `auth` Neon Function** (user decision, 2026-12-04): Group 6's own verification showed Neon Managed Better Auth cannot serve the native Expo app (web-only client packages, no `expo()` server plugin). The neon-auth skill's fallback path keeps Lakebase Postgres and satisfies the same acceptance items.

- [x] Current Neon Managed Better Auth / Better Auth Expo docs were consulted before implementation (evidence: decision note in progress.md §7). _(Managed roadmap + docs searched for RN/Expo support; `@neon/auth` 0.8.2 tarball inspected for exports; Better Auth Expo integration contract verified; decision recorded in §7)_
- [x] Registration (sign-up) works end to end against ~~Managed Better Auth~~ the self-managed Better Auth server. _(curl-verified: 200 + user row created; **user-confirmed working in Expo Go on device**, 2026-12-04)_
- [x] Sign-in works with a registered email/password; wrong credentials produce a handled error (no crash). _(curl-verified: sign-in 200; wrong password 401 `INVALID_EMAIL_OR_PASSWORD`; **user-confirmed the handled error message on device** ("Invalid email or password"))_
- [x] Sign-out returns the user to sign-in and the tabs are unreachable while unauthenticated (root redirect + `(tabs)` guard still active). _(curl-verified: session revoked, `get-session` → null; **user-confirmed sign-out on device**, incl. the double-navigation flash fix `f811844`; guard bundles carry the real session hook)_
- [x] Session persists across a full app restart (SecureStore); session expiration is handled without crashing. _(**user-confirmed restart persistence on device**, 2026-12-05; expiration surfaces as session → null via the guard, server-side 7-day sessions)_
- [x] `src/features/auth/mock-session.tsx` is removed or fully dev-quarantined; no screen imports it. _(deleted in `feat(8.3)`; grep over `src/` returns zero references)_
- [x] The real session hook exposes the same minimal shape as `MockSession` (D2) — the diff on `src/app/(auth)/*`, `(tabs)/home.tsx`, `(tabs)/profile.tsx` shows no markup/visual changes, only the session hook swap. _(two documented deviations, both user-driven: an error line on sign-in/sign-up that renders only on auth failure, and the `Button` loading spinner color fix — `src/components/ui/button.tsx` — reported by the user during device testing)_
- [x] Screens still render mock data (D1 — repository swap is Phase 9.2, not this stage). _(mock-data import gate re-run at closeout: only `src/repositories/mock/*` touches fixtures)_

## 5. Project-wide quality gate

- [x] `npx tsc --noEmit` — clean. _(closeout run, 2026-12-05)_
- [x] `npx expo lint` — clean. _(closeout run)_
- [x] `npx prettier --check src specs` — clean. _(closeout run)_
- [x] App boots and the route walk passes: `/`, `/sign-in`, `/sign-up`, `/home`, `/applications`, `/companies`, `/profile` (web render HTTP 200 + Android entry bundle compiles; per-session fallback per the §8 no-emulator note). _(closeout route walk: 11 routes all 200 on a fresh server; Android entry bundle 6.9 MB compiles; Android root-layout route bundle carries `SessionProvider`/`sessionPending`/`expo-secure-store`; **plus real-device confirmation** of the full auth loop via Expo Go)_
- [x] DoD 6 (no unnecessary dependencies): `master...HEAD` package.json diff contains only the Neon-fold-in packages plus the Group 3 Drizzle/driver additions, each justified in progress.md §7. _(verified: `@neon/config`/`@neon/env` (fold-in), drizzle-orm/pg/@types/pg/dotenv/drizzle-kit (8.2a), better-auth/@better-auth/expo/@neon/functions/expo-secure-store/expo-network (8.3))_
- [x] DoD 7 (no unrelated screens modified): `master...HEAD` diff touches no screen under `src/app/` except the session-hook swaps listed in §4, and no file under `src/components/`. _(verified, with the single sanctioned exception: `src/components/ui/button.tsx` — the user-reported loading-spinner fix, recorded in §6)_

## 6. Merge readiness

- [x] All boxes above checked with evidence recorded in `specs/progress.md`. _(closeout entry `8.x`, 2026-12-05)_
- [x] `specs/progress.md` updated: Stage 8 row + §5 tracker + §6 closeout entry + §7 decisions.
- [x] PR opened with a per-group roll-up; merge only after this file is fully green.
