# Stage 1 — Design System: Implementation Plan

Numbered task groups mapping 1:1 to roadmap phases (`specs/roadmap.md` lines 93–139). Each group ends with verification and a commit before the next begins. Scope and decisions: `requirements.md`. Merge gate: `validation.md`.

## Group 1 — Phase 1.1: Define color tokens

**Objective:** Every color in the reference has a role-named token; no hexes live anywhere else.

1. Sample the reference (`design/job app tracker reference.png`) and create `src/theme/colors.ts` with these groups:
   - `primary` — purple accent, pressed variant, light/tint variant (chips, selected states)
   - `background` — light lavender screen background
   - `surface` — white cards, inputs
   - `text` — primary (near-black), secondary (gray), tertiary (light gray), inverse (on-purple)
   - `border` — light gray input/card borders
   - `status` — `applied` (green), `interview` (purple), `offer` (teal), `rejected` (red); each `{ bg, text }` for badge rendering
   - `metricTints` — the four pastel dashboard card tints (lavender, green, orange, red)
   - `tabBar` — active (purple), inactive (gray), background (white)
2. Doc-comment each group with what it maps to in the reference screen.
3. Confirm no other file contains hex values (`grep -rE "#[0-9a-fA-F]{6}" src/ --exclude-dir=theme` → empty).

**Acceptance (roadmap):** color tokens cover primary, secondary, background, surface, text, border, semantic status colors.

## Group 2 — Phase 1.2: Define typography

**Objective:** Complete type scale for the reference's hierarchy.

1. Install the font (decision D3): `npx expo install @expo-google-fonts/inter expo-font`; verify `expo-doctor` stays 20/20.
2. Load Inter in `src/app/_layout.tsx` using the current SDK 58 documented pattern (`useFonts` + `SplashScreen.preventAutoHideAsync()`/`hideAsync()`), removing the hold only when fonts are ready.
3. Create `src/theme/typography.ts`:
   - `fontFamily` — Inter regular/bold references
   - Scale entries for: `displayHeading` (greeting "Alex 👋"), `pageTitle` ("Applications"), `sectionHeading` ("Recent Applications"), `body`, `label` (chips, tab labels), `caption` (dates, subtitles) — each with `fontSize`, `lineHeight`, `fontWeight`
   - Proportions from the reference: body ≈ 15–17pt, captions ≈ 12–13pt, page titles ≈ 28–32pt
4. Verify the app still boots and fonts load (web render + native bundle compile).

**Acceptance (roadmap):** display, page titles, section headings, body, labels, captions with weights and line heights.

## Group 3 — Phase 1.3: Define spacing and sizing

**Objective:** One spacing/sizing vocabulary for all future components.

Create `src/theme/spacing.ts`:

- `space` — 4pt-base scale: `xs` 4, `sm` 8, `md` 12, `lg` 16, `xl` 20, `xxl` 24, `xxxl` 32
- `radii` — `sm` (inputs/chips ≈ 10–12), `md` (buttons ≈ 12–14), `lg` (cards ≈ 16), `xl` (hero/illustration containers ≈ 20+), `full` (pills, circular buttons)
- `controlHeights` — `input` ≈ 50, `button` ≈ 50, `chip` ≈ 34, `tabBar` ≈ 56+
- `iconSizes` — small 16, default 20–24, large 32
- `cardPadding` ≈ 16–20, `screenPadding` ≈ 20 (horizontal)

**Acceptance (roadmap):** spacing scale, radii, input heights, button heights, icon sizes, card padding, screen horizontal padding.

## Group 4 — Phase 1.4: Define shadows and elevations

**Objective:** Consistent card and floating-element elevation.

Create `src/theme/shadows.ts`:

- `card` — very subtle per reference: low-opacity shadow, large blur, small y-offset; include Android `elevation` counterpart
- `floating` — stronger elevation for FAB / bottom sheet / dialogs
- Type each as a `ViewStyle`-compatible object (importable into `StyleSheet.create`)

**Acceptance (roadmap):** consistent card and floating-element elevation established.

## Group 5 — Phase 1.5: Create theme configuration

**Objective:** Everything centralized; the single import point for the design system.

1. Create `src/theme/index.ts` — re-export `colors`, `typography`, `spacing`, `shadows`, and an assembled `theme` object.
2. Confirm decision D6: plain-object imports via `@/theme`; no React context.
3. Full check sweep: `npm run typecheck && npm run lint && npm run format:check`; boot the app; grep proof that no file outside `src/theme/` defines design values.

**Acceptance (roadmap):** no screen requires its own independent design tokens.

## Group 6 — Stage closeout

**Objective:** Stage 1 verified and merged.

1. Run the full `validation.md` gate.
2. Update `specs/progress.md`: Stage 1 → `Completed` with date, §5 tracker, §6 phase history for 1.1–1.5, §7 decisions (D1–D6), §11 summary → next action: plan Stage 2.
3. Verify commit history is clean (one commit per group).
4. Open a PR to `master` only after every `validation.md` checkbox passes.

## Execution rules for every group

- Roadmap §3 Definition of Done applies: tokens work, nothing broken, TS/lint pass, no unnecessary dependencies (only the Inter packages), no unrelated files modified.
- Update `specs/progress.md` after each completed group.
- One commit per group: `feat(1.1):`, `feat(1.2):`, `feat(1.3):`, `feat(1.4):`, `feat(1.5):`, `docs(1.x):`.
- Conflicts with specs → stop and record in `specs/progress.md` §8.
