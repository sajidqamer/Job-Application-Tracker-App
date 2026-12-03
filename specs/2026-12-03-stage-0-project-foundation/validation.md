# Stage 0 — Project Foundation: Validation

How to know the implementation succeeded and can be merged. Run every command from the repository root. All checks are merge-blocking unless marked otherwise.

## 1. Phase acceptance criteria → concrete evidence

### Phase 0.1 — Initialize Expo

Roadmap acceptance: _"The starter application runs on Android and iOS."_

| #     | Check                          | Command / evidence                                                                                  | Pass condition                                                          |
| ----- | ------------------------------ | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 0.1.1 | Dependency/config health       | `npx expo-doctor`                                                                                   | No unresolved errors (warnings are recorded in `specs/progress.md` §8). |
| 0.1.2 | App boots                      | `npx expo start`                                                                                    | Dev server starts; placeholder screen renders.                          |
| 0.1.3 | Android renders                | Emulator/device via `npx expo start --android`                                                      | Placeholder screen renders.                                             |
| 0.1.4 | iOS renders                    | Simulator/emulator; else web fallback `npx expo start --web` (decision D6)                          | Placeholder screen renders; fallback noted in progress.md if used.      |
| 0.1.5 | No dangling starter references | `grep -r "reset-project\|themed-text\|app-tabs\|animated-icon\|use-color-scheme" src/ package.json` | No matches outside comments/history.                                    |

### Phase 0.2 — Configure TypeScript

Roadmap acceptance: _"TypeScript checks pass."_

| #     | Check                   | Command / evidence                        | Pass condition                                    |
| ----- | ----------------------- | ----------------------------------------- | ------------------------------------------------- |
| 0.2.1 | Typecheck script exists | `npm run typecheck`                       | Runs and exits 0.                                 |
| 0.2.2 | Strict mode enforced    | `tsconfig.json` contains `"strict": true` | Yes.                                              |
| 0.2.3 | Aliases resolve         | `src/app/index.tsx` imports via `@/`      | `typecheck` passes with the alias import present. |

### Phase 0.3 — Configure code quality

Roadmap acceptance: _"The project passes linting and formatting checks."_

| #     | Check         | Command / evidence                                  | Pass condition                                    |
| ----- | ------------- | --------------------------------------------------- | ------------------------------------------------- |
| 0.3.1 | ESLint        | `npm run lint`                                      | Exits 0, zero errors.                             |
| 0.3.2 | Prettier      | `npm run format:check`                              | Exits 0, no unformatted files.                    |
| 0.3.3 | Scripts wired | `package.json` has `lint`, `format`, `format:check` | All present and use `npx expo install`ed tooling. |

### Phase 0.4 — Establish folder structure

Roadmap acceptance: _"Routes, features, shared components, themes, types, and mock data have clear locations."_

| #     | Check                           | Evidence                                                                   | Pass condition                         |
| ----- | ------------------------------- | -------------------------------------------------------------------------- | -------------------------------------- |
| 0.4.1 | Tree matches tech-stack.md §3   | `git ls-files src/` diffed against the structure list in `plan.md` Group 4 | All directories exist and are tracked. |
| 0.4.2 | No premature backend dirs       | `src/repositories/neon/` must **not** exist                                | Absent.                                |
| 0.4.3 | Placeholder route groups render | App boots; `(auth)` and `(tabs)` placeholders reachable                    | No crash, no missing-route errors.     |
| 0.4.4 | Skeleton passes tooling         | `npm run typecheck && npm run lint && npm run format:check`                | All exit 0.                            |

### Phase 0.5 — Configure assets

Roadmap acceptance: _"Assets load correctly."_

| #     | Check                          | Evidence                                                                     | Pass condition                                    |
| ----- | ------------------------------ | ---------------------------------------------------------------------------- | ------------------------------------------------- |
| 0.5.1 | `app.json` asset paths resolve | Every `icon`, `splash-icon`, `android-icon-*`, `favicon` path exists on disk | All present.                                      |
| 0.5.2 | No missing-asset warnings      | Boot log on both platforms (or web fallback)                                 | No asset warnings.                                |
| 0.5.3 | Font infrastructure            | `assets/fonts/` exists; font decision recorded                               | Directory present, decision noted in progress.md. |
| 0.5.4 | Company logo directory         | `assets/images/logos/` exists                                                | Present with `.gitkeep`.                          |

## 2. Definition of Done (roadmap §3) — merge-blocking checklist

- [ ] 1. The requested feature works (each phase's acceptance criteria above).
- [ ] 2. Existing completed features still work (app boots after every group).
- [ ] 3. TypeScript checks pass (`npm run typecheck`).
- [ ] 4. Relevant lint checks pass (`npm run lint`).
- [ ] 5. Validation and error states are handled (N/A at Stage 0 — no forms or data yet; the placeholder screens must not throw).
- [ ] 6. No unnecessary dependencies are introduced (only ESLint/Prettier tooling plus an optional font package).
- [ ] 7. No unrelated screens are modified (`git diff` per commit touches only that group's scope).
- [ ] 8. The implementation follows the project constitution (CLAUDE.md, AGENTS.md, mission.md).
- [ ] 9. The result is reviewed before moving to the next phase (progress.md updated after each group).

## 3. Process checks before merge

- [ ] `specs/progress.md` updated: Stage 0 row and stage log show `Completed` with a real completion date; phase history entries for 0.1–0.5 filled (Section 6 template); decisions recorded in Section 7; any gaps recorded in Section 8.
- [ ] Commit history on `feature/stage-0-project-foundation` is clean: one commit per group plus the scaffolding-removal and planning-docs commits; no `git stash` residue, no unrelated files.
- [ ] Working tree clean after final commit (`git status` shows nothing pending).
- [ ] No backend artifact introduced: no Neon packages, no auth packages, no `.env`, no `src/repositories/neon/`, no API base URLs. (`grep -ri "neon\|better-auth\|DATABASE_URL" package.json src/` returns nothing.)

## 4. Explicit non-goals (must NOT be present at merge time)

- Design tokens, theme files with real values (`src/theme/` is empty scaffolding only).
- Shared UI components beyond trivial placeholder screens.
- Real navigation shell with actual tabs — `(tabs)/_layout.tsx` placeholders only.
- Mock data fixtures or repository interfaces (Stage 5 scope).
- Any dependency from tech-stack.md §2.1's stack that isn't needed to boot Stage 0.

## 5. Merge

Merge `feature/stage-0-project-foundation` → `master` (per the user's PR flow: target `main` only for PRs from `master` after verification). After merge:

- Delete the feature branch.
- `specs/progress.md` §11 "Next milestone" should already read: proceed to **Stage 1 — Design System**.
