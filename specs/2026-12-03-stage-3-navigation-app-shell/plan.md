# Stage 3 — Navigation and App Shell: Implementation Plan

Numbered task groups mapping to roadmap phases (`specs/roadmap.md` lines 226–263), in the build order from decision D1 (route groups first, containers before tabs, skins after structure). Each group ends with verification and a commit before the next begins. Scope and decisions: `requirements.md`. Merge gate: `validation.md`.

## Group 1 — Phase 3.1: Route groups and skeleton screens

**Objective:** Every planned screen exists and is reachable as a placeholder.

1. Replace `src/app/(auth)/_layout.tsx` placeholder with a Stack layout for the auth group (no real screens wired yet; sign-in/sign-up/forgot-password created here).
2. Create placeholder screens (D3): `(auth)/sign-in.tsx`, `(auth)/sign-up.tsx`, `(auth)/forgot-password.tsx`.
3. Create the main-group placeholder screens: `(tabs)/home.tsx`, `(tabs)/applications.tsx`, `(tabs)/companies.tsx`, `(tabs)/profile.tsx` (tabs `_layout.tsx` is replaced in Group 3 but the group compiles with a simple pass-through until then).
4. Create non-tab detail routes as placeholders: `applications/[id].tsx`, `applications/add.tsx`, `applications/edit/[id].tsx`, `companies/[id].tsx`, `companies/add.tsx`, `companies/edit/[id].tsx`, and the four `settings/*.tsx` routes from the planned route surface.
5. Remove the `applications/.gitkeep` / `companies/.gitkeep` placeholders once real files exist.

**Acceptance (roadmap):** `(auth)` and the main application route group exist; no `index.tsx` inside either group; all planned routes resolve.

## Group 2 — Phase 3.4: Screen layouts

**Objective:** The reusable screen container the tab screens render inside.

Create `src/components/layout/screen.tsx` (and the `src/components/layout/index.ts` barrel):

- `Screen` — safe-area container honoring `padding.screen`, background from `colors.background`, optional `scrollable` and `noPadding` variants
- Keyboard handling prop (`keyboardShouldPersistTaps` / `KeyboardAvoidingView` wrapper option) per roadmap 3.4
- Placeholder tab screens updated to render inside `Screen`

**Acceptance (roadmap):** reusable screen containers with safe-area and keyboard handling exist and are used by the tab placeholders.

## Group 3 — Phase 3.2: Bottom navigation

**Objective:** Four working tabs: Home, Applications, Companies, Profile.

1. Read the current expo-router SDK 58 Tabs docs before implementing.
2. Replace `src/app/(tabs)/_layout.tsx` with a `Tabs` navigator: `home`, `applications`, `companies`, `profile` (D4); header disabled on tab screens (headers are per-screen in later stages).
3. Placeholder icons only in this group (e.g. a bare label bar); full icon/label skinning lands in Group 4.

**Acceptance (roadmap):** tab switching between the four destinations works from the app's initial state.

## Group 4 — Phase 3.3: Tab layouts

**Objective:** Icons, labels, active states, and navigation behavior on the tab bar.

1. Lucide icons per tab (Home / FileText / Building2 / User families), sized via `iconSize.md`, colored from `colors.tabBar.active` / `.inactive` per focused state.
2. Labels, background from `colors.tabBar.background`, height from `controlHeight.tabBar`; no per-screen token values (grep-enforced).
3. Verify tab switching preserves state per expo-router defaults and the bar renders on both platforms.

**Acceptance (roadmap):** configured icons, labels, active states, and navigation behavior.

## Group 5 — Phase 3.5: Navigation transitions

**Objective:** Correct stack behavior for every non-tab screen kind.

1. Root Stack config: detail screens (`applications/[id]`, `companies/[id]`) push normally with back behavior; add screens (`applications/add`, `companies/add`) use `presentation: "modal"` (D5); edit screens push with prefilled-route placeholders; settings screens push with back.
2. Verify the Stage 2 `BackButton` component composes into the (placeholder) headers of pushed screens.
3. Platform check: modal presentation on iOS vs Android.

**Acceptance (roadmap):** appropriate navigation behavior for detail, add, edit, settings, and modal screens — all routes navigable from app start (e.g. via the `(dev)` showcase or direct URL during dev).

## Group 6 — Stage closeout

**Objective:** Stage 3 verified and merged.

1. Full navigation walk: from app start, reach every planned route (tab taps + pushes/modals via dev navigation or URL).
2. Run the full `validation.md` gate.
3. Update `specs/progress.md`: Stage 3 → `Completed`, §5 tracker, §6 phase history for 3.1–3.5, §7 decisions (D1–D6), §11 summary → next action: plan Stage 4.
4. PR to `master` only after every checkbox passes.

## Execution rules for every group

- Roadmap §3 Definition of Done: features work, nothing broken, TS/lint pass, no unnecessary dependencies, no unrelated files modified.
- Design-discipline greps after each group: no hexes/fontSizes/shadows outside `src/theme/`.
- Update `specs/progress.md` after each completed group.
- One commit per group: `feat(3.1):`, `feat(3.4):`, `feat(3.2):`, `feat(3.3):`, `feat(3.5):`, `docs(3.x):`.
- Conflicts with specs → stop and record in `specs/progress.md` §8.
