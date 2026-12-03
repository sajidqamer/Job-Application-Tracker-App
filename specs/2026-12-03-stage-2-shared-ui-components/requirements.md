# Stage 2 — Shared UI Components: Requirements

## Scope

Implement **Stage 2 — Shared UI Components** from `specs/roadmap.md` (Phases 2.1–2.6, lines 143–222), built from the Stage 1 design tokens (`@/theme`) and verified through a dev-only showcase route.

### Included

- Phase 2.1 — Buttons: `primary | secondary | outline | ghost | destructive | iconButton`, each with default / pressed / disabled / loading states.
- Phase 2.4 — Status badges: Applied, Interview, Offer, Rejected. _(Built before cards — see D3.)_
- Phase 2.2 — Inputs: text, password, search, multiline, date, select.
- Phase 2.3 — Cards: standard, metric, application, company, settings.
- Phase 2.5 — Other shared: avatar, logo, divider, section heading, back button, icon wrapper, toggle, checkbox, radio selector, modal, bottom sheet, confirmation dialog.
- Phase 2.6 — Feedback: loading indicator, skeleton, empty state, error state, success feedback.
- Icon library setup (Lucide) — required by icon button, icon wrapper, and feedback components.

### Explicitly out of scope

- Restyling any existing screen (the root placeholder stays as-is; the showcase route is dev-only).
- React Hook Form / Zod wiring (Stage 4+ forms) — inputs expose value/onChange/error-slot props only.
- A date-picker library — `date-input.tsx` renders display/format props; the picker arrives with Stage 7 forms.
- Jest/testing framework (roadmap defers the suite; visual verification happens in the showcase route per D2).
- Any backend dependency (Part A rule 11).

## Decisions

| #   | Decision                                                                                                                                                                                                                                                                                                     | Reason                                                                                                                                         |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | **Add Lucide**: `npx expo install lucide-react-native react-native-svg` (user-confirmed). One `Icon` wrapper component (Phase 2.5) standardizes size/color/stroke over the library.                                                                                                                          | tech-stack.md §2.1 plans both packages; icon button, tab bar (Stage 3), and empty states need icons.                                           |
| D2  | **Dev-only showcase route** `src/app/(dev)/components.tsx` (user-confirmed): renders every component variant/state in scrollable sections. Removed or kept as an internal tool — decided at closeout.                                                                                                        | "Build and verify components individually" (roadmap) with no test suite configured.                                                            |
| D3  | **Build order** 2.1 → 2.4 → 2.2 → 2.3 → 2.5 → 2.6. Roadmap numbering is kept in phase/commit names.                                                                                                                                                                                                          | Status badges (2.4) are embedded inside cards (2.3), so badges exist first; feedback (2.6) builds on buttons (2.1) and the modal family (2.5). |
| D4  | **Component API conventions**: union-type variant props (`ButtonVariant`, `InputType`…), `Pressable` over `TouchableOpacity`, every component accepts a `style` override and spreads rest props, accessibility props (`accessibilityRole`, `accessibilityLabel`, `accessibilityState`) wired from the start. | Phase 11.7 accessibility review is merge-blocking later; retrofitting is costly.                                                               |
| D5  | **No new dependencies beyond the Lucide pair.** Modal/bottom sheet use React Native built-ins (`Modal`, `Pressable`) plus the already-installed gesture-handler/reanimated. RHF/Zod/date-picker stay out.                                                                                                    | Definition of Done rule 6; avoid premature abstractions (tech-stack.md principle 9).                                                           |
| D6  | **File conventions** (Stage 0 doc): one component per kebab-case file (`application-card.tsx`), PascalCase exports, all re-exported from the existing `src/components/ui/index.ts` barrel.                                                                                                                   | Consistency across Stages 2–9.                                                                                                                 |
| D7  | **Destructive color**: add a small `colors.destructive` group (`{ default, pressed, light, text }`) to `src/theme/colors.ts` — a Stage 1 token-file amendment recorded in progress.md §7, not a redesign.                                                                                                    | The destructive button and error state need a red family distinct from the `status.rejected` badge tint.                                       |

## Dependencies between phases

```
Icon setup (D1) ─→ 2.1 Buttons (iconButton variant) ──────────┐
                 2.4 Status badges ─────────────────────────→ 2.3 Cards (embed badges)
                 2.2 Inputs ──────────────────────────────────┤
                 2.5 Other shared (modal/bottom-sheet ← confirmation dialog;
                     icon wrapper ← icon setup) ──────────────┤
                 └──────────────────────────────────────────→ 2.6 Feedback
                     (empty state ← 2.1 button; error/success ← tokens) ─→ Stage 3 gate
```

- **Stage 1 tokens → everything**: components consume only `@/theme` — no raw hexes, font sizes, or shadows (grep-enforced).
- **Icon setup → 2.1, 2.5, 2.6**: icon button variant, icon wrapper, empty/error/success states.
- **2.4 → 2.3**: badges inside application/company cards.
- **2.1 → 2.6**: empty state renders a call-to-action button.
- **2.5 modal/bottom-sheet → confirmation dialog**: dialog composes over them.
- **2.2 select input → 2.5 bottom sheet**: the select control opens the sheet.

## External dependencies and constraints

- **`lucide-react-native` + `react-native-svg`** — the only new packages, installed with `npx expo install` (AGENTS.md). Check current SDK 58 docs for react-native-svg/web notes before writing the `Icon` wrapper.
- Existing gates: `npm run typecheck`, `npm run lint`, `npm run format:check`, `npx expo-doctor`.
- Existing deps reused: `react-native-gesture-handler`, `react-native-reanimated` (already installed) for sheet drag behavior if the docs pattern requires.

## Risks

| Risk                                                        | Mitigation                                                                                                                               |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| react-native-svg / Lucide quirks on web or SDK 58           | Read the current Lucide React Native + expo docs before the Icon wrapper; verify web render + native bundle compile right after install. |
| Showcase route grows unwieldy                               | One section per component group, rendered from a small array of variants; dev-only group `(dev)` keeps it out of production navigation.  |
| API drift discovered mid-stage (e.g. cards need more slots) | Record amendments in progress.md §7 rather than silently changing shipped component APIs.                                                |
| Accessibility retrofit                                      | D4 makes accessible props mandatory from the first component.                                                                            |
