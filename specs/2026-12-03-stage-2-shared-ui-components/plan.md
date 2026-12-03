# Stage 2 — Shared UI Components: Implementation Plan

Numbered task groups mapping to roadmap phases (`specs/roadmap.md` lines 143–222), in the build order from decision D3 (badges before cards). Each group ends with verification and a commit before the next begins. Scope and decisions: `requirements.md`. Merge gate: `validation.md`.

## Group 0 — Icon library setup

**Objective:** Lucide available and rendering before any component needs it.

1. `npx expo install lucide-react-native react-native-svg`; verify `npx expo-doctor` stays 20/20.
2. Check the current Lucide React Native + expo docs for SDK 58/web specifics before writing the wrapper.
3. Add the `colors.destructive` group to `src/theme/colors.ts` (decision D7) — the only Stage 1 token amendment.
4. Boot check on web render + android/ios bundles (SVG in the graph).

**Acceptance:** Dependencies installed, token amendment committed, app boots.

## Group 1 — Phase 2.1: Buttons

**Objective:** All six button variants with all four states.

Create `src/components/ui/button.tsx`:

- Variants: `primary` (purple fill, white text), `secondary` (light tint fill, purple text), `outline` (border + purple text on white), `ghost` (no fill/border, purple text), `destructive` (red fill, white text), `iconButton` (circular, icon only)
- States: default, pressed (opacity/pressed token), disabled (muted), loading (`ActivityIndicator` replaces content; keeps height)
- Sizes/heights from `controlHeight.button`; radii from `radii.md`/`full`; text from `typography.label`+; pressed styling via `Pressable` style callback
- Accessibility: `accessibilityRole="button"`, `accessibilityState={{ disabled, busy }}`, label passthrough
- Full-width button (the reference's "Add Application") supported via `fullWidth` prop

**Acceptance (roadmap):** all variants and states listed above exist and render in the showcase.

## Group 2 — Phase 2.4: Status components

**Objective:** The four semantic badges.

Create `src/components/ui/status-badge.tsx`:

- Maps `ApplicationStatus` → `colors.status[status]` (`{ bg, text }` pairs from Stage 1)
- Pill shape (`radii.full`), label typography, optional size `sm | md`
- `accessibilityRole="text"` with the status as label

**Acceptance (roadmap):** Applied, Interview, Offer, Rejected badges.

## Group 3 — Phase 2.2: Inputs

**Objective:** The six input types with a consistent API.

Create under `src/components/ui/`:

- `text-input.tsx` — label, optional leading icon, error slot (`error?: string` renders helper text in destructive color), height `controlHeight.input`, border `colors.border` + focus token
- `password-input.tsx` — wraps text input with visibility toggle (Lucide `Eye`/`EyeOff`)
- `search-input.tsx` — leading `Search` icon, clear button
- `multiline-input.tsx` — min height + scroll, same skin
- `date-input.tsx` — read-only display + calendar icon (opens picker in Stage 7)
- `select-input.tsx` — read-only display + chevron, opens the bottom sheet from Group 5 (placeholder wiring in the showcase until then)

**Acceptance (roadmap):** text, password, search, multiline, date, select inputs.

## Group 4 — Phase 2.3: Cards

**Objective:** The five card types from the reference.

Create under `src/components/ui/`:

- `card.tsx` — base surface: white bg, `radii.lg`, `shadowCard`, `padding.card`
- `metric-card.tsx` — tinted bg (`colors.metricTints`), icon, value (`typography.pageTitle`), caption
- `application-card.tsx` — logo slot, job title, company, metadata row (work type · employment type · date), `StatusBadge` right-aligned
- `company-card.tsx` — logo, name, application count, last-application date (grid-ready)
- `settings-card.tsx` — settings row: leading icon, label, trailing value or chevron, press + divider support

**Acceptance (roadmap):** standard, metric, application, company, settings cards.

## Group 5 — Phase 2.5: Other shared components

**Objective:** The twelve remaining shared primitives.

Create under `src/components/ui/` (order within group: icon wrapper first, modal/bottom sheet before confirmation dialog):

- `icon-wrapper.tsx` — standardized Lucide icon sizing/color/stroke via tokens
- `avatar.tsx` — image or initials fallback, sizes
- `logo.tsx` — app logo image wrapper
- `divider.tsx` — hairline using `colors.border`
- `section-heading.tsx` — `typography.sectionHeading` + optional trailing action link
- `back-button.tsx` — chevron-left icon button wired to `router.back()`
- `toggle.tsx` — accessible switch (`accessibilityRole="switch"`)
- `checkbox.tsx` — accessible checkbox (`accessibilityRole="checkbox"`)
- `radio-selector.tsx` — accessible radio group (`accessibilityRole="radio"`)
- `modal.tsx` — RN `Modal` wrapper with overlay + dismiss
- `bottom-sheet.tsx` — sheet over `Modal`, drag handle, gesture-handler/reanimated per docs if needed
- `confirmation-dialog.tsx` — composes modal/bottom-sheet: title, message, destructive confirm + cancel (used by Stage 7–9 delete flows)

**Acceptance (roadmap):** all twelve components.

## Group 6 — Phase 2.6: Feedback components

**Objective:** The five feedback types.

Create under `src/components/ui/`:

- `loading-indicator.tsx` — centered `ActivityIndicator` wrapper with optional label
- `skeleton.tsx` — shimmer-free placeholder blocks (surface.muted, radii) sized via props
- `empty-state.tsx` — icon (via icon wrapper), title, body, optional `Button` CTA
- `error-state.tsx` — destructive-colored icon + retry button slot
- `success-feedback.tsx` — check icon + title/body, auto-dismiss hook optional

**Acceptance (roadmap):** loading, skeleton, empty, error, success feedback.

## Group 7 — Stage closeout

**Objective:** Stage 2 verified and merged.

1. Showcase route final pass — every variant/state rendered and visually checked.
2. Decide showcase-route fate (delete or keep as internal tool) and record it.
3. Run the full `validation.md` gate.
4. Update `specs/progress.md`: Stage 2 → `Completed`, §5 tracker, §6 phase history for 2.1–2.6, §7 decisions (D1–D7), §11 summary → next action: plan Stage 3.
5. PR to `master` only after every checkbox passes.

## Execution rules for every group

- Roadmap §3 Definition of Done: components work, nothing broken, TS/lint pass, no unnecessary dependencies, no unrelated files modified.
- Design-discipline greps after each group: no hexes/fontSizes/shadows outside `src/theme/`.
- Update `specs/progress.md` after each completed group.
- One commit per group: `feat(2.1):`, `feat(2.4):`, `feat(2.2):`, `feat(2.3):`, `feat(2.5):`, `feat(2.6):`, `docs(2.x):`.
- Conflicts with specs → stop and record in `specs/progress.md` §8.
