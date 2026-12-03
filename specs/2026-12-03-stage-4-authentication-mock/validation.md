# Stage 4 — Authentication UI (Mock): Validation Gate

Merge only when every check below passes. Evidence goes in the progress.md Stage 4 entry.

## Automated checks

- [ ] `npx tsc --noEmit` — clean.
- [ ] `npm run lint` — clean (includes Prettier).
- [ ] `npm run format:check` — clean.
- [ ] `npx expo-doctor` — no new failures vs the Stage 2/3 baseline (19–20/20; the
      network-dependent RN Directory check may fail as a known environment note).
- [ ] Zero new backend artifacts: no Neon/Better Auth/auth-provider imports, no database
      drivers, no new network code (grep the branch diff).

## Dependency discipline (DoD 6)

- [ ] Branch diff touches no `package.json`/lockfile **unless** requirements.md decision 2
      adopted RHF+Zod — if so, packages installed via `npx expo install` and limited to
      `react-hook-form` + `zod`.

## Scope discipline (DoD 7)

- [ ] Branch diff does not modify: `(tabs)/{home,applications,companies}.tsx`,
      `(dev)/components.tsx`, `src/components/ui/*`, `src/theme/*` (theme additions only
      if a genuine token gap is found — record as a decision).
- [ ] Deleted routes are gone and nothing references them (grep for `sign-up`,
      `forgot-password`, `settings/`, `applications/edit`).

## Route-surface checks

- [ ] `(auth)` contains only `_layout.tsx` and `sign-in.tsx`.
- [ ] `src/app/settings/` does not exist.
- [ ] `src/app/applications/edit/` does not exist.
- [ ] `(dev)/navigation.tsx` has no dead links (its route list matches the live surface).

## Manual QA (roadmap 4.x acceptance)

- [ ] **4.1 validation:** submitting an empty form shows required-field errors; a
      malformed email shows a format error; the password visibility toggle works.
- [ ] **4.1 success:** valid credentials sign in and land on Home.
- [ ] **4.2 gate:** fresh boot (signed out) opens sign-in, never the tabs; direct
      navigation/URL to a tab route is redirected to sign-in; after sign-in all four
      tabs work.
- [ ] **4.3 profile:** Profile tab shows a static profile card (avatar, name, email);
      mock sign-out returns to sign-in and the gate re-engages (tabs unreachable).
- [ ] Regression: tab switching, existing placeholder screens, and the component showcase
      (`/components`) still work; no new errors in dev-server output.
- [ ] Boot verified: web render + Android entry bundle compiles (iOS bundle if practical),
      per the established D6 fallback (no emulators attached).

## Definition of Done cross-check (roadmap §3)

1. Feature works (checks above). 2. Existing features still work (regression walk).
2. TypeScript passes. 4. Lint passes. 5. Validation/error states handled (4.1 errors).
3. No unnecessary dependencies. 7. No unrelated screens modified. 8. Constitution followed
   (mock-only, token-only, repository-friendly). 9. Reviewed before merge.
