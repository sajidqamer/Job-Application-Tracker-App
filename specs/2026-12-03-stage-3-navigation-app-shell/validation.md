# Stage 3 — Navigation and App Shell: Validation

How to know the implementation succeeded and can be merged. All checks run from the repository root and are merge-blocking unless marked otherwise.

## 1. Phase acceptance criteria → concrete evidence

### Phase 3.1 — Route groups

Roadmap: authentication route group and main application route group.

| #     | Check                        | Evidence                       | Pass condition                                                                     |
| ----- | ---------------------------- | ------------------------------ | ---------------------------------------------------------------------------------- |
| 3.1.1 | All planned routes exist     | `src/app/` tree                | Every route in the planned surface (requirements.md) has a placeholder file         |
| 3.1.2 | No group index collision     | Directory listing              | No `index.tsx` directly inside `(auth)` or `(tabs)`                                 |
| 3.1.3 | Auth group layout            | `(auth)/_layout.tsx`           | Real Stack layout replaces the Phase 0.4 placeholder; group renders                 |
| 3.1.4 | Placeholders render          | Boot + navigate                | Each placeholder shows title text inside the `Screen` container, no crash           |

### Phase 3.4 — Screen layouts

Roadmap: reusable screen containers with safe-area and keyboard handling.

| #     | Check                 | Evidence                        | Pass condition                                                       |
| ----- | --------------------- | ------------------------------- | -------------------------------------------------------------------- |
| 3.4.1 | `Screen` container    | `src/components/layout/screen.tsx` | Safe-area respected on devices with notches/home indicator        |
| 3.4.2 | Keyboard handling     | Demo with an input (dev-only)   | Content stays reachable while the keyboard is open                    |
| 3.4.3 | Reuse                 | Code review                     | Tab placeholders use `Screen`; no screen defines its own safe-area logic |

### Phase 3.2 — Bottom navigation

Roadmap: Home, Applications, Companies, Profile.

| #     | Check           | Evidence          | Pass condition                                          |
| ----- | --------------- | ----------------- | -------------------------------------------------------- |
| 3.2.1 | Four tabs       | App boot          | Tab bar shows exactly the four destinations from mission §4 |
| 3.2.2 | Switching       | Manual taps       | Each tap renders the corresponding placeholder screen     |

### Phase 3.3 — Tab layouts

Roadmap: icons, labels, active states, navigation behavior.

| #     | Check              | Evidence              | Pass condition                                                     |
| ----- | ------------------ | --------------------- | ------------------------------------------------------------------ |
| 3.3.1 | Icons + labels     | Tab bar               | Lucide icons + labels per tab; correct size/color from tokens      |
| 3.3.2 | Active state       | Tab bar               | Focused tab uses `colors.tabBar.active`; unfocused `.inactive`     |
| 3.3.3 | Token-only styling | Grep (§3)             | No raw colors/sizes in the tabs layout                             |

### Phase 3.5 — Navigation transitions

Roadmap: detail, add, edit, settings, modal screens.

| #     | Check                    | Evidence              | Pass condition                                                          |
| ----- | ------------------------ | --------------------- | ------------------------------------------------------------------------ |
| 3.5.1 | Detail push + back       | Navigate to `[id]`    | Push animation, back gesture/button returns                               |
| 3.5.2 | Add modal                | Navigate to `add`     | `presentation: "modal"` behavior (or recorded fallback) on both platforms |
| 3.5.3 | Edit/settings push       | Navigate to routes    | Push with back behavior                                                   |
| 3.5.4 | Full walk                | Manual navigation log | Every planned route reachable from app start; nothing unreachable         |

## 2. Definition of Done (roadmap §3) — merge-blocking checklist

- [ ] 1. Requested features work (all routes navigable; tab bar functional).
- [ ] 2. Existing completed features still work (root placeholder, `(dev)` showcase, fonts/SplashScreen boot unchanged).
- [ ] 3. TypeScript checks pass (`npm run typecheck`).
- [ ] 4. Relevant lint checks pass (`npm run lint`).
- [ ] 5. Validation and error states are handled (N/A for navigation shells; unknown-route fallback is Expo Router's default — record if changed).
- [ ] 6. No unnecessary dependencies (zero new packages; D6).
- [ ] 7. No unrelated screens modified (`src/app/index.tsx`, `(dev)/components.tsx`, `src/components/ui/*` untouched).
- [ ] 8. Follows the project constitution (CLAUDE.md, AGENTS.md, mission.md design principles).
- [ ] 9. Result reviewed before next phase (progress.md updated per group).

## 3. Design-discipline greps (merge-blocking)

- [ ] `grep -rEn "#[0-9a-fA-F]{3,8}" src/components/layout/ src/app/\(tabs\)/ src/app/\(auth\)/ src/app/applications/ src/app/companies/ src/app/settings/` → no matches outside `@/theme` usage.
- [ ] `grep -rE "fontSize|fontWeight|shadowColor|shadowOpacity" src/components/layout/ src/app/\(tabs\)/ …` → no matches.
- [ ] `screen.tsx` (and any layout barrel) exported from `src/components/layout/index.ts`.
- [ ] Kebab-case filenames, PascalCase exports (Stage 0 naming conventions).

## 4. Process checks before merge

- [ ] `specs/progress.md` updated: Stage 3 row + log → `Completed` with date; §6 entries for 3.1–3.5; §7 decisions D1–D6; §11 → next action: plan Stage 4.
- [ ] Commit history: one commit per group in D1 order (3.1, 3.4, 3.2, 3.3, 3.5), clean diffs.
- [ ] Working tree clean after final commit.
- [ ] No backend artifacts (`grep -riE "neon|better-auth|DATABASE_URL" package.json src/` → nothing).
- [ ] App boots on both platforms (and web render, matching Stage 2 practice).

## 5. Explicit non-goals (must NOT be present at merge time)

- Real screen content: dashboards, lists, forms, charts, or sign-in logic in any placeholder.
- Mock authentication wiring (Stage 4) or mock repositories (Stage 5).
- Root `/` placeholder restyled or removed (removal happens in Stage 5).
- New dependencies of any kind.

## 6. Merge

Merge `feature/stage-3-navigation-app-shell` → `master` via PR after all checkboxes pass. After merge: delete the branch (local + remote); `specs/progress.md` §11 reads: proceed to **Stage 4 — Authentication UI**.
