# Stage 1 — Design System: Validation

How to know the implementation succeeded and can be merged. All checks run from the repository root and are merge-blocking.

## 1. Phase acceptance criteria → concrete evidence

### Phase 1.1 — Color tokens

Roadmap acceptance: covers primary, secondary, background, surface, text, border, semantic status colors.

| #     | Check                                        | Evidence                                                  | Pass condition                                                                                            |
| ----- | -------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 1.1.1 | `src/theme/colors.ts` exists with all groups | Read the file                                             | `primary`, `background`, `surface`, `text`, `border`, `status` (4 statuses), plus `metricTints`, `tabBar` |
| 1.1.2 | Palette matches the reference                | Compare against `design/job app tracker reference.png`    | Lavender bg, white surfaces, purple primary, green/purple/teal/red statuses                               |
| 1.1.3 | No stray hexes                               | `grep -rE "#[0-9a-fA-F]{3,8}\b" src/ --exclude-dir=theme` | No matches                                                                                                |

### Phase 1.2 — Typography

Roadmap acceptance: display, page titles, section headings, body, labels, captions with weights and line heights.

| #     | Check                                               | Evidence                                                                                      | Pass condition                                     |
| ----- | --------------------------------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| 1.2.1 | `src/theme/typography.ts` has all six scale entries | Read the file                                                                                 | Each with `fontSize` + `lineHeight` + `fontWeight` |
| 1.2.2 | Inter installed via Expo                            | `package.json` contains `@expo-google-fonts/inter` + `expo-font` with SDK-compatible versions | `npx expo-doctor` still 20/20                      |
| 1.2.3 | Font loads before first paint                       | `src/app/_layout.tsx` uses the splash-screen hold pattern                                     | App renders with Inter, no FOUT                    |
| 1.2.4 | App boots                                           | Web render + Android bundle compile via Metro                                                 | HTTP 200, no warnings                              |

### Phase 1.3 — Spacing and sizing

Roadmap acceptance: spacing scale, radii, input/button heights, icon sizes, card padding, screen horizontal padding.

| #     | Check                                             | Evidence      | Pass condition                                                                                       |
| ----- | ------------------------------------------------- | ------------- | ---------------------------------------------------------------------------------------------------- |
| 1.3.1 | `src/theme/spacing.ts` covers all roadmap bullets | Read the file | `space` scale, `radii`, control heights for input/button, icon sizes, `cardPadding`, `screenPadding` |

### Phase 1.4 — Shadows and elevations

Roadmap acceptance: consistent card and floating-element elevation.

| #     | Check                                                 | Evidence      | Pass condition                                            |
| ----- | ----------------------------------------------------- | ------------- | --------------------------------------------------------- |
| 1.4.1 | `src/theme/shadows.ts` has card + floating elevations | Read the file | Both `ViewStyle`-compatible; Android `elevation` included |

### Phase 1.5 — Theme configuration

Roadmap acceptance: no screen requires its own independent design tokens.

| #     | Check                         | Evidence                                                           | Pass condition                     |
| ----- | ----------------------------- | ------------------------------------------------------------------ | ---------------------------------- |
| 1.5.1 | Barrel centralizes tokens     | `src/theme/index.ts` re-exports all four files + assembled `theme` | All groups reachable via `@/theme` |
| 1.5.2 | Design-token discipline holds | `grep -rE "fontSize                                                | fontWeight                         | shadowColor | #[0-9a-fA-F]{6}" src --include-dir=…`outside`src/theme/` | No matches in screens/components |

## 2. Definition of Done (roadmap §3) — merge-blocking checklist

- [ ] 1. The requested feature works (tokens exist and are importable via `@/theme`).
- [ ] 2. Existing completed features still work (app boots; placeholder screens render).
- [ ] 3. TypeScript checks pass (`npm run typecheck`).
- [ ] 4. Relevant lint checks pass (`npm run lint`).
- [ ] 5. Validation and error states are handled (N/A — no forms yet).
- [ ] 6. No unnecessary dependencies (only `@expo-google-fonts/inter` + `expo-font`).
- [ ] 7. No unrelated screens modified (`src/app/index.tsx` untouched except font-related `_layout.tsx` change).
- [ ] 8. Follows the project constitution (CLAUDE.md, AGENTS.md, mission.md §5).
- [ ] 9. Result reviewed before next phase (progress.md updated per group).

## 3. Process checks before merge

- [ ] `specs/progress.md` updated: Stage 1 row + stage log → `Completed` with real date; §6 entries for 1.1–1.5; §7 decisions D1–D6 recorded; §11 points to Stage 2.
- [ ] Commit history on `feature/stage-1-design-system`: one commit per group, clean diffs (theme files + planning docs + `_layout.tsx` only).
- [ ] Working tree clean after final commit.
- [ ] No backend artifacts (`grep -riE "neon|better-auth|DATABASE_URL" package.json src/` empty).

## 4. Explicit non-goals (must NOT be present at merge time)

- Shared components or real screens (Stage 2+).
- ThemeProvider/context or dark-theme machinery (D6 — revisit at Stage 9 preferences or later).
- Root placeholder screen restyled — tokens exist but are not yet applied to it.
- Any backend/package additions beyond the two Inter packages.

## 5. Merge

Merge `feature/stage-1-design-system` → `master` via PR after all checkboxes pass. After merge: delete the branch (local + remote), `specs/progress.md` §11 "Next milestone" reads: proceed to **Stage 2 — Shared UI Components**.
