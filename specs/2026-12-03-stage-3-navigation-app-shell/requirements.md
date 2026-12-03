# Stage 3 — Navigation and App Shell: Requirements

## Scope

Implement **Stage 3 — Navigation and App Shell** from `specs/roadmap.md` (Phases 3.1–3.5, lines 226–263): turn the placeholder route groups from Phase 0.4 into a working app shell where every planned screen is navigable as a placeholder. Built from Stage 1 tokens (`@/theme`) and Stage 2 shared components (`@/components/ui`).

### Included

- Phase 3.1 — Route groups: the `(auth)` group and the main application route group; all planned screen routes created as placeholders.
- Phase 3.2 — Bottom navigation: Home, Applications, Companies, Profile.
- Phase 3.3 — Tab layouts: icons, labels, active states, navigation behavior.
- Phase 3.4 — Screen layouts: reusable screen containers with safe-area and keyboard handling.
- Phase 3.5 — Navigation transitions: behavior for detail, add, edit, settings, and modal screens.

### Explicitly out of scope

- Any real screen content — all screens are placeholders per the stage acceptance ("even if their content is initially a placeholder"). Screens get real content in Stages 4, 6–9.
- Mock authentication / sign-in flows (Stage 4) — this stage builds the route group, not its screens.
- Any backend or data dependency (Part A rule 11; repositories arrive in Stage 5).
- New dependencies — expo-router, `react-native-safe-area-context`, and `lucide-react-native` are already installed.

## Planned route surface (per mission §4 + tech-stack.md §3)

```text
src/app/
  _layout.tsx                 (exists — root Stack, fonts, SplashScreen; unchanged)
  index.tsx                   (exists — placeholder; removed in Stage 5, untouched here)
  (dev)/components.tsx        (exists — dev-only showcase; untouched)
  (auth)/
    _layout.tsx               (replace placeholder)
    sign-in.tsx
    sign-up.tsx
    forgot-password.tsx
  (tabs)/
    _layout.tsx               (replace placeholder — bottom tabs)
    home.tsx
    applications.tsx
    companies.tsx
    profile.tsx
  applications/
    [id].tsx                  (detail)
    add.tsx
    edit/[id].tsx
  companies/
    [id].tsx                  (detail)
    add.tsx
    edit/[id].tsx
  settings/
    personal-information.tsx
    change-password.tsx
    notification-preferences.tsx
    preferences.tsx
```

> Constraint from progress.md §7: no `index.tsx` directly inside `(auth)` or `(tabs)` — it would collide with the root `/` route.

## Decisions

| #   | Decision                                                                                                                                                                                                                      | Reason                                                                                                       |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| D1  | **Build order 3.1 → 3.4 → 3.2 → 3.3 → 3.5.** Roadmap numbering is kept in phase/commit names.                                                                                                                                 | Containers (3.4) are needed by tab screens when they stop being bare Views; 3.3 only skins what 3.2 creates. |
| D2  | **Screen container lives in `src/components/layout/`** (`screen.tsx` — safe-area container honoring `padding.screen`; optional keyboard variant per roadmap 3.4).                                                             | tech-stack.md §3 reserves `components/layout` for this; `src/components/ui/` stays for visual primitives.    |
| D3  | **Placeholder screens render `Screen` + a centered title** only — no real headers, lists, or forms.                                                                                                                           | Stage acceptance; prevents redesign churn in later stages.                                                   |
| D4  | **Bottom tabs via expo-router `Tabs`** with Lucide icons (`Home`, `FileText`/equivalent, `Building2`/equivalent, `User`/equivalent), labels, active/inactive states from `colors.tabBar`; height from `controlHeight.tabBar`. | Mission §4 fixes exactly four destinations; tech-stack.md §2.1 mandates Lucide.                              |
| D5  | **Stack presentation by screen kind** (Phase 3.5): detail/edit/settings → standard push with back; add → `presentation: "modal"`; confirmations via Stage 2 dialogs, not routes.                                              | Roadmap 3.5 lists exactly these kinds.                                                                       |
| D6  | **No new dependencies.** Navigation uses expo-router built-ins + already-installed safe-area/screens/gesture-handler.                                                                                                         | Definition of Done rule 6.                                                                                   |

## Dependencies between phases

```
Stage 1 tokens + Stage 2 components ──────────────────────────────┐
3.1 Route groups (all placeholder screens) ──→ 3.2 Bottom nav ─→ 3.3 Tab layouts
        │                                                  └──────────→ 3.5 Transitions
        └→ 3.4 Screen containers (independent of 3.2/3.3) ────────────┘
3.1–3.5 complete ─→ Stage 4 (auth UI fills `(auth)`) and Stages 6–9 (screens fill tabs)
```

- **3.1 → everything**: 3.2/3.3/3.5 need existing routes; nothing else can be verified until routes exist.
- **3.4 → 3.2**: tab screens render inside the `Screen` container.
- **3.2 → 3.3**: icons/labels/active states skin the tabs created in 3.2.
- **3.1 + 3.4 → 3.5**: stack configs ride on existing routes and reuse the back button/containers.

## External dependencies and constraints

- Expo Router (SDK 58, `expo-router ~58.0.34`) — file-based routing; follow AGENTS.md Expo Router conventions.
- `react-native-safe-area-context` and `react-native-screens` already installed via Expo.
- Theme tokens reused, not amended: `colors.tabBar` (active/inactive/background), `controlHeight.tabBar` (60), `iconSize.md/lg`, `padding.screen`.
- Existing gates: `npm run typecheck`, `npm run lint`, `npm run format:check`, `npx expo-doctor`.

## Risks

| Risk                                                               | Mitigation                                                                                                        |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Root `/` route collision with group indexes                        | Respect the recorded constraint — no `index.tsx` inside `(auth)`/`(tabs)`; root placeholder stays.                |
| Tabs package differences in expo-router SDK 58 (JS vs native tabs) | Read current expo-router Tabs docs before Group 2; use the documented default.                                    |
| Modal presentation inconsistencies across iOS/Android              | Verify `presentation: "modal"` behavior on both platforms during Group 5; fall back to default push where needed. |
| Scope creep into real screen content                               | Placeholders only (D3); any real screen discovered necessary → stop and record in progress.md §8.                 |
