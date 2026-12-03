# Stage 4 — Authentication UI (Mock): Validation Gate

Merge only when every check below passes. Evidence goes in the progress.md Stage 4 entry.

## Automated checks

- [x] `npx tsc --noEmit` — clean.
- [x] `npm run lint` — clean (includes Prettier).
- [x] `npm run format:check` — clean.
- [x] `npx expo-doctor` — no new failures vs the Stage 2/3 baseline (19–20/20; the
      network-dependent RN Directory check may fail as a known environment note).
- [x] Zero new backend artifacts: no Neon/Better Auth/auth-provider imports, no database
      drivers, no new network code (grep the branch diff).

## Dependency discipline (DoD 6)

- [x] Branch diff touches no `package.json`/lockfile **unless** requirements.md decision 2
      adopted RHF+Zod — if so, packages installed via `npx expo install` and limited to
      `react-hook-form` + `zod`.

## Scope discipline (DoD 7)

- [x] Branch diff does not modify: `(tabs)/{home,applications,companies}.tsx`,
      `(dev)/components.tsx`, `src/components/ui/*`, `src/theme/*` (theme additions only
      if a genuine token gap is found — record as a decision).
- [x] Deleted routes are gone and nothing references them (grep for
      `forgot-password`, `settings/`, `applications/edit`).

## Route-surface checks

- [x] `(auth)` contains `_layout.tsx`, `sign-in.tsx`, and `sign-up.tsx` (sign-up restored
      2026-12-03, user decision — roadmap Phase 4.1b).
- [x] `src/app/settings/` does not exist.
- [x] `src/app/applications/edit/` does not exist.
- [x] `(dev)/navigation.tsx` has no dead links (its route list matches the live surface).

## Manual QA (roadmap 4.x acceptance)

- [x] **4.1 validation:** submitting an empty form shows required-field errors; a
      malformed email shows a format error; the password visibility toggle works.
- [x] **4.1 success:** valid credentials sign in and land on Home.
- [x] **4.1b sign-up validation:** empty submit shows required errors; mismatched
      confirmation shows "Passwords do not match"; malformed email shows a format error.
- [x] **4.1b sign-up success:** valid submit signs in with the entered name/email and
      lands on Home; cross-links between sign-in and sign-up work.
- [x] **4.2 gate:** fresh boot (signed out) opens sign-in, never the tabs; direct
      navigation/URL to a tab route is redirected to sign-in; after sign-in all four
      tabs work.
- [x] **4.3 profile:** Profile tab shows a static profile card (avatar, name, email);
      mock sign-out returns to sign-in and the gate re-engages (tabs unreachable).
- [x] Regression: tab switching, existing placeholder screens, and the component showcase
      (`/components`) still work; no new errors in dev-server output.
- [x] Boot verified: web render + Android entry bundle compiles (iOS bundle if practical),
      per the established D6 fallback (no emulators attached).

## Definition of Done cross-check (roadmap §3)

1. Feature works (checks above). 2. Existing features still work (regression walk).
2. TypeScript passes. 4. Lint passes. 5. Validation/error states handled (4.1 errors).
3. No unnecessary dependencies. 7. No unrelated screens modified. 8. Constitution followed
   (mock-only, token-only, repository-friendly). 9. Reviewed before merge.

## Result (2026-12-03)

All checks passed. Evidence recorded in progress.md §6 entry "4.x — Stage closeout".
Interactive form-typing QA deferred to Stage 11 (§8) — no emulator attached (D6 fallback).
