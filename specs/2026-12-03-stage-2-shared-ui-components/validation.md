# Stage 2 — Shared UI Components: Validation

How to know the implementation succeeded and can be merged. All checks run from the repository root and are merge-blocking unless marked otherwise.

## 1. Phase acceptance criteria → concrete evidence

### Group 0 — Icon library setup

| #   | Check                       | Evidence                                                                                   | Pass condition                      |
| --- | --------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------- |
| 0.1 | Lucide installed via Expo   | `package.json` has `lucide-react-native` + `react-native-svg` with SDK-compatible versions | `npx expo-doctor` stays 20/20       |
| 0.2 | Destructive token amendment | `colors.destructive` group in `src/theme/colors.ts`                                        | Present; recorded in progress.md §7 |
| 0.3 | SVG in bundle graph         | Boot: web render + android/ios bundle compile                                              | HTTP 200, no SVG errors             |

### Phase 2.1 — Buttons

Roadmap: variants primary, secondary, outline, ghost, destructive, icon button; states default, pressed, disabled, loading.

| #     | Check                 | Evidence                    | Pass condition                                                  |
| ----- | --------------------- | --------------------------- | --------------------------------------------------------------- |
| 2.1.1 | All 6 variants render | Showcase section            | All visible with correct token colors                           |
| 2.1.2 | All 4 states          | Showcase section            | Pressed/disabled/loading visibly distinct; loading keeps height |
| 2.1.3 | Accessibility         | Code review of `button.tsx` | `accessibilityRole="button"`, disabled/busy state exposed       |
| 2.1.4 | Token-only styling    | Grep (§3)                   | No raw values in the component                                  |

### Phase 2.4 — Status components

Roadmap: badges for Applied, Interview, Offer, Rejected.

| #     | Check       | Evidence           | Pass condition                                                                                     |
| ----- | ----------- | ------------------ | -------------------------------------------------------------------------------------------------- |
| 2.4.1 | Four badges | Showcase           | Colors match `colors.status` pairs; pill shape                                                     |
| 2.4.2 | Type safety | `status-badge.tsx` | Status union type matches `ApplicationStatus` naming (or documented stub until Stage 5 types land) |

### Phase 2.2 — Inputs

Roadmap: text, password, search, multiline, date, select.

| #     | Check             | Evidence              | Pass condition                                                                      |
| ----- | ----------------- | --------------------- | ----------------------------------------------------------------------------------- |
| 2.2.1 | Six inputs render | Showcase              | Correct skins; password toggle works; search clears; select opens sheet placeholder |
| 2.2.2 | Error slot        | Showcase (error demo) | Error text renders in destructive token                                             |
| 2.2.3 | Accessibility     | Code review           | Labels associated; toggles expose state                                             |

### Phase 2.3 — Cards

Roadmap: standard, metric, application, company, settings cards.

| #     | Check             | Evidence    | Pass condition                                                                                                               |
| ----- | ----------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 2.3.1 | Five cards render | Showcase    | Match reference: tints on metric card, badge on application card, grid-ready company card, settings row with chevron/divider |
| 2.3.2 | Composition       | Code review | Cards compose `StatusBadge`/`IconWrapper` rather than duplicating them                                                       |

### Phase 2.5 — Other shared components

Roadmap: avatar, logo, divider, section heading, back button, icon wrapper, toggle, checkbox, radio selector, modal, bottom sheet, confirmation dialog.

| #     | Check         | Evidence    | Pass condition                                                                                    |
| ----- | ------------- | ----------- | ------------------------------------------------------------------------------------------------- |
| 2.5.1 | All 12 render | Showcase    | Each works: toggle/checkbox/radio switch state; modal/sheet open+dismiss; dialog confirms/cancels |
| 2.5.2 | Composition   | Code review | Dialog composes modal/sheet; back button reuses icon button pattern                               |

### Phase 2.6 — Feedback components

Roadmap: loading, skeleton, empty, error, success.

| #     | Check        | Evidence    | Pass condition                                                    |
| ----- | ------------ | ----------- | ----------------------------------------------------------------- |
| 2.6.1 | All 5 render | Showcase    | Empty state with CTA button; error with retry; success with check |
| 2.6.2 | Composition  | Code review | Empty/error reuse Button + IconWrapper                            |

## 2. Definition of Done (roadmap §3) — merge-blocking checklist

- [ ] 1. Requested features work (all components render and interact in the showcase).
- [ ] 2. Existing completed features still work (boot clean; root placeholder untouched).
- [ ] 3. TypeScript checks pass (`npm run typecheck`).
- [ ] 4. Relevant lint checks pass (`npm run lint`).
- [ ] 5. Validation and error states are handled (input error slot; error-state component; disabled/loading button states).
- [ ] 6. No unnecessary dependencies (only `lucide-react-native` + `react-native-svg` added).
- [ ] 7. No unrelated screens modified (root placeholder unchanged; only new route is `(dev)/components`).
- [ ] 8. Follows the project constitution (CLAUDE.md, AGENTS.md, mission.md design principles).
- [ ] 9. Result reviewed before next phase (progress.md updated per group).

## 3. Design-discipline greps (merge-blocking)

- [ ] `grep -rEn "#[0-9a-fA-F]{3,8}" src/components/ src/app/\(dev\)/` → no matches (components consume `@/theme` only).
- [ ] `grep -rE "fontSize|fontWeight|shadowColor|shadowOpacity" src/components/ src/app/\(dev\)/` → no matches.
- [ ] Every component file re-exported from `src/components/ui/index.ts`.
- [ ] One component per kebab-case file, PascalCase exports (Stage 0 naming conventions).

## 4. Process checks before merge

- [ ] `specs/progress.md` updated: Stage 2 row + log → `Completed` with date; §6 entries for 2.1–2.6; §7 decisions D1–D7; §11 → next action: plan Stage 3.
- [ ] Commit history: one commit per group in D3 order, clean diffs.
- [ ] Working tree clean after final commit.
- [ ] No backend artifacts (`grep -riE "neon|better-auth|DATABASE_URL" package.json src/` → nothing).
- [ ] Showcase-route fate decided and recorded (delete at closeout or keep as internal tool).

## 5. Explicit non-goals (must NOT be present at merge time)

- Restyled root placeholder or any real screen content.
- React Hook Form / Zod wiring in inputs (value/onChange/error props only).
- A date-picker library.
- New dependencies beyond the Lucide pair.
- Any backend dependency.

## 6. Merge

Merge `feature/stage-2-shared-ui-components` → `master` via PR after all checkboxes pass. After merge: delete the branch (local + remote); `specs/progress.md` §11 reads: proceed to **Stage 3 — Navigation and App Shell**.
