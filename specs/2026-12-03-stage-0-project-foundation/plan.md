# Stage 0 — Project Foundation: Implementation Plan

This plan is a series of numbered task groups. Each group maps 1:1 to a roadmap phase (see `specs/roadmap.md` Stage 0) and ends with verification and a commit before the next group begins. Work exactly one group at a time. Scope, decisions, and dependencies are in `requirements.md`; the merge gate is in `validation.md`.

## Group 1 — Phase 0.1: Initialize Expo (verify + cleanup)

**Objective:** The starter application runs, and the project is free of dangling starter references.

1. Verify the existing Expo SDK 58 project boots: `npx expo start` and load the placeholder screen.
2. Confirm rendering on Android and iOS per decision D6 (emulator/simulator, web + `expo-doctor` fallback if none attached).
3. Remove the dead `reset-project` npm script entry from `package.json` (its file, `scripts/reset-project.js`, is already deleted).
4. Grep the repository for imports of removed starter modules (`@/components/`, `@/constants/theme`, `@/hooks/use-theme`, deleted images) and fix any dangling references.
5. Run `npx expo-doctor` and resolve reported issues.

**Acceptance (roadmap):** The starter application runs on Android and iOS.

## Group 2 — Phase 0.2: Configure TypeScript

**Objective:** Strict TypeScript with working path aliases is enforced by a script.

1. Confirm `tsconfig.json` strict mode and both aliases (`@/*` → `./src/*`, `@/assets/*` → `./assets/*`) resolve (they already exist — verify, don't redesign).
2. Add `"typecheck": "tsc --noEmit"` to `package.json` scripts.
3. Prove alias resolution by importing a module via `@/` in `src/app/index.tsx` (e.g. a trivial constant from `src/theme` or a types file).
4. Document naming conventions in this directory (`requirements.md` D7 links here):
   - Files: `kebab-case.ts`/`.tsx` (e.g. `application-card.tsx`); Expo Router route files keep their reserved names (`_layout.tsx`, `index.tsx`).
   - Components/Types: `PascalCase` exports.
   - Hooks: `use-<name>.ts`, hook function `useCamelCase`.
   - Repositories: `<domain>.repository.ts` (interfaces), `<domain>.mock.ts` (mock implementations).
   - Theme files: `kebab-case` (`colors.ts`, `spacing.ts` under `src/theme/`).
5. Run `npm run typecheck` — must pass.

**Acceptance (roadmap):** TypeScript checks pass.

## Group 3 — Phase 0.3: Configure code quality

**Objective:** The project passes linting and formatting checks.

1. Install ESLint tooling with `npx expo install eslint eslint-config-expo` (check current `eslint-config-expo` docs first — flat config is expected for SDK 58/`expo lint`).
2. Create `eslint.config.js` using flat config, with `eslint-config-expo` as base; no custom rules yet beyond what `expo lint` requires.
3. Install Prettier (`npx expo install prettier prettier-plugin-*` if plugins needed, else dev-dependency via npm — prefer `npx expo install`).
4. Create `.prettierrc.json` (single quotes or double quotes per existing code style — match `expo-router` generated code, which uses double quotes; no semicolon changes; `printWidth: 100`) and `.prettierignore` (`node_modules/`, `.expo/`, `ios/`, `android/`).
5. Add scripts: `"lint": "expo lint"` (exists), `"lint:fix": "expo lint -- --fix"` if supported, `"format": "prettier --write ."`, `"format:check": "prettier --check ."`.
6. Run `npm run lint` and `npm run format:check` on the whole project — both must pass with zero errors (format existing files with `npm run format` first if needed).

**Acceptance (roadmap):** The project passes linting and formatting checks.

## Group 4 — Phase 0.4: Establish folder structure

**Objective:** Routes, features, shared components, themes, types, and mock data have clear locations (tech-stack.md §3).

Create the skeleton — directories with `.gitkeep`, plus the barrel/index files named below:

```
src/app/(auth)/            # placeholder _layout.tsx + placeholder index
src/app/(tabs)/            # placeholder _layout.tsx + placeholder index
src/app/applications/      # empty (route files arrive in Stage 3)
src/app/companies/         # empty
src/components/ui/         # index.ts barrel (empty for now)
src/components/layout/
src/features/auth/  src/features/dashboard/  src/features/applications/
src/features/companies/  src/features/profile/
src/repositories/interfaces/   # empty — contracts arrive in Stage 5
src/repositories/mock/         # empty — mock implementations arrive in Stage 5
src/lib/mock/data/             # empty — fixtures arrive in Stage 5
src/lib/api/  src/lib/auth/  src/lib/query/
src/domain/application/  src/domain/company/  src/domain/dashboard/
src/hooks/
src/theme/
src/types/
```

Notes:

- No `src/repositories/neon/` (decision D4). No `assets/` changes here (Group 5).
- `(auth)` and `(tabs)` placeholders must render trivial views so Expo Router picks up the groups without crashing; they are replaced in Stage 3+.
- Keep every file in this group a placeholder — no tokens, no real components (Stage 1+ boundary).
- Verify: `npm run typecheck`, `npm run lint`, `npm run format:check`, and the app still boots.

**Acceptance (roadmap):** Routes, features, shared components, themes, types, and mock data have clear locations.

## Group 5 — Phase 0.5: Configure assets

**Objective:** Assets load correctly.

1. Create `assets/fonts/` and load a neutral default font only if needed to boot (decision D3); if no font is added, record that Stage 1 will choose the typeface.
2. Create `assets/images/logos/` for future company logos (empty with `.gitkeep`).
3. Verify app icon, adaptive icons, favicon, and splash placeholders render: confirm every path referenced in `app.json` exists on disk and loads (the current Expo defaults qualify as placeholders per the roadmap).
4. Confirm no missing-asset warnings at boot on both platforms (per D6 fallback if no devices).

**Acceptance (roadmap):** Assets load correctly.

## Group 6 — Stage closeout

**Objective:** Stage 0 verified and merged.

1. Run the full Definition-of-Done gate from `validation.md` (all commands, all checkboxes).
2. Update `specs/progress.md`:
   - Stage 0 status → `Completed`, with verification results and completion date.
   - Section 5 (Current Phase Tracker), Section 6 (phase history entries for 0.1–0.5), Section 7 (decisions: record anything new from `requirements.md`), Section 11 (Latest Project Summary: next action → plan Stage 1).
3. Verify commit history on this branch is clean (cleanup commit → docs commit → one commit per group).
4. Open a PR to `main` only after every `validation.md` checkbox passes.

---

## Execution rules for every group

- Definition of Done from `specs/roadmap.md` §3 applies to each group: feature works, existing features still work, TypeScript passes, lint passes, no unnecessary dependencies, no unrelated files modified.
- Update `specs/progress.md` after each completed group (not only at closeout).
- One commit per group, message prefixed with the phase (`chore(0.1):`, `build(0.2):`, `build(0.3):`, `feat(0.4):`, `chore(0.5):`, `docs(0.x): closeout`).
- If a conflict with the specs is discovered, stop and record it in `specs/progress.md` §8 rather than improvising.
