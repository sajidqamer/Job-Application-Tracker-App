# Stage 0 — Project Foundation: Requirements

## Scope

Implement **Stage 0 — Project Foundation** from `specs/roadmap.md` (Phases 0.1–0.5), following `specs/mission.md` (product direction) and `specs/tech-stack.md` (technology choices and folder architecture).

### Included

- Phase 0.1 — Initialize Expo (verify the existing Expo project runs; finish starter cleanup).
- Phase 0.2 — Configure TypeScript (strict mode, path aliases, naming conventions, typecheck script).
- Phase 0.3 — Configure code quality (ESLint + Prettier, lint/format scripts).
- Phase 0.4 — Establish folder structure (the tree defined in tech-stack.md §3).
- Phase 0.5 — Configure assets (image/icon directories, fonts, app icon and splash placeholders).

### Explicitly out of scope

- Stage 1+ work: no design tokens, no typography definitions, no shared components, no screens, no navigation shell.
- Any backend dependency: no Neon, no Better Auth, no database, no API client (roadmap General Rule 11 and progress.md Part A boundary).
- New runtime dependencies beyond ESLint/Prettier tooling and (if needed) one font package.

## Decisions

| #   | Decision                                                                                                                                                                                                                                                                                                                                                                     | Reason                                                                                                                                                |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Phase 0.1 is treated as **verify-and-finish-cleanup**, not create-from-scratch. The Expo SDK 58 / RN 0.88 project already exists (`package.json`, `app.json`, `tsconfig.json`) and the Expo starter scaffolding has been removed.                                                                                                                                            | Creating a new Expo project would discard working configuration and contradict the roadmap rule "Inspect the existing project before making changes". |
| D2  | Keep the `src/` layout convention already in use (`src/app/` for routes).                                                                                                                                                                                                                                                                                                    | tech-stack.md §3 defines the app under `src/`; Expo Router reads routes from `src/app/` and the alias `@/*` → `src/*` is already configured.          |
| D3  | Fonts at Stage 0: add the `assets/fonts/` directory and load a neutral default (e.g. Inter via `expo-font`) only if required to boot cleanly. The reference design (`design/job app tracker reference.png`) does not name a typeface yet — the final font choice belongs to Stage 1 (Design System).                                                                         | Avoids committing to a typeface before Stage 1 defines typography tokens.                                                                             |
| D4  | Repository folders: create `src/repositories/interfaces/` and `src/repositories/mock/` now; do **not** create `src/repositories/neon/` (tech-stack.md §3 explicitly says it is not needed during the UI phase).                                                                                                                                                              | Prevents empty backend-shaped directories (Part A rule 11).                                                                                           |
| D5  | The uncommitted starter cleanup already present in the working tree is committed as the feature branch's first commit before any planning docs.                                                                                                                                                                                                                              | Keeps the branch history clean: scaffolding removal, then planning docs, then phase work.                                                             |
| D6  | Platform verification (Phase 0.1 acceptance: "runs on Android and iOS") is satisfied by confirming the dev server boots and the app renders on an attached Android emulator/device and an iOS simulator/emulator where available; if neither is attached, web (`npx expo start --web`) plus `expo-doctor` is the fallback and the gap is recorded in `specs/progress.md` §8. | Matches what is verifiable on the Windows development machine.                                                                                        |
| D7  | Naming conventions are documented in this directory (see `plan.md` Group 2) rather than in a separate `docs/naming.md`, and referenced from CLAUDE.md only if it grows later.                                                                                                                                                                                                | Keeps Stage 0 documentation co-located with the stage plan.                                                                                           |

## Dependencies between phases

```
0.1 Initialize/verify Expo  ──┬─→ 0.2 TypeScript  ──→ 0.4 Folder structure ──┐
                              └─→ 0.3 Code quality ──────────────────────────┤
0.5 Assets (needs 0.1 only; can run in parallel with 0.2–0.4) ────────────────┤
                                                                               └→ Stage 0 acceptance
```

- **0.1 → 0.2, 0.3, 0.5**: everything requires a runnable Expo project.
- **0.2 → 0.3**: ESLint/TypeScript parser configuration uses the tsconfig (strict mode, aliases).
- **0.2 + 0.3 → 0.4**: the folder skeleton is validated by typecheck and lint passing on it — the tooling must exist first. Alias (`@/*`) resolution from 0.2 is how new modules will be imported.
- **0.4 → Stage 1 gate**: "No screen requires its own independent design tokens" (roadmap Phase 1.5) requires `src/theme/` to exist.
- **0.5 → Stage 1 gate**: typography tokens (Phase 1.2) require the font infrastructure from 0.5.

## External dependencies and constraints

- **Expo SDK 58 / React Native 0.88** — APIs may differ from training data. Per `AGENTS.md`, consult https://docs.expo.dev/versions/v58.0.0/ before writing any code touching an Expo API, and use `npx expo install` for all new packages.
- **npm, not bun** — `package-lock.json` is present (CLAUDE.md).
- **TypeScript ~6.0.3** — strict mode is already on via `expo/tsconfig.base` + explicit `"strict": true`.
- **ESLint flat config** — `eslint.config.js` (JS), matching how `npx expo lint` expects to find configuration in current SDK versions.
- **Windows / Git Bash** environment — verify scripts work cross-shell (no POSIX-only npm scripts).

## Risks

| Risk                                                           | Mitigation                                                                                            |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| No Android/iOS device or emulator attached during verification | Fallback per D6; record gap in progress.md blockers.                                                  |
| ESLint plugin versions incompatible with Expo SDK 58           | Use `npx expo lint`'s bundled tooling and current `eslint-config-expo` docs, not remembered versions. |
| Empty directories with no files break `tsc` include globs      | Use `.gitkeep` plus minimal index barrels; verify with `npx tsc --noEmit`.                            |
| Removing starter files leaves dangling imports                 | Grep for removed module names before committing; typecheck confirms.                                  |
