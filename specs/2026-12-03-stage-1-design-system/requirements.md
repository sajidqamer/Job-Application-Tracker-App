# Stage 1 — Design System: Requirements

## Scope

Implement **Stage 1 — Design System** from `specs/roadmap.md` (Phases 1.1–1.5), following `specs/mission.md` §5 (product design direction) and `specs/tech-stack.md` (architecture principles), with `design/job app tracker reference.png` as the visual source of truth.

### Included

- Phase 1.1 — Define color tokens (`src/theme/colors.ts`).
- Phase 1.2 — Define typography (`src/theme/typography.ts`, Inter font package).
- Phase 1.3 — Define spacing and sizing (`src/theme/spacing.ts`).
- Phase 1.4 — Define shadows and elevations (`src/theme/shadows.ts`).
- Phase 1.5 — Create theme configuration (`src/theme/index.ts` barrel).

### Explicitly out of scope

- Stage 2+ work: no shared components, no real screens, no navigation changes — the root placeholder screen stays untouched.
- Dark theme implementation (mission's light/dark/system preference is _reserved for_, not implemented in, this stage).
- ThemeProvider/context machinery (components will import plain token objects; revisit when dark mode is scheduled).
- Any backend dependency (Part A rule 11).

## Decisions

| #   | Decision                                                                                                                                                                                                                                                                                                                                                                                 | Reason                                                                                                                                      |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Palette is **extracted from the reference image** (sampled, then finalized against it during implementation): lavender background ≈ `#EFEDFA`, purple primary ≈ `#6C5CE7`, white surfaces, near-black text ≈ `#1A1A2E`, status colors Applied = green, Interview = purple, Offer = teal, Rejected = red, pastel metric-card tints. Exact hexes are confirmed while building `colors.ts`. | mission.md §5 names the reference as primary visual direction; sampling beats guessing.                                                     |
| D2  | **Light theme only.** Token files structure color exports so a dark palette can be added later as a sibling (e.g. exported from one `palette` object) without rewriting consumers.                                                                                                                                                                                                       | progress.md Stage 1 notes: "Support the intended light visual design."                                                                      |
| D3  | **Add Inter** (user-confirmed): `npx expo install @expo-google-fonts/inter expo-font`; load in `src/app/_layout.tsx` with a splash-screen hold via `expo-splash-screen` so fonts render before first paint. Typography tokens reference concrete Inter weights.                                                                                                                          | The reference clearly uses a geometric sans; Stage 0 decision D3 deferred the typeface choice to Stage 1. Only new dependency of the stage. |
| D4  | Token file shape follows the Stage 0 naming conventions: kebab-case files (`colors.ts`, `typography.ts`, `spacing.ts`, `shadows.ts`), grouped camelCase exports consumed as `colors.primary`, `colors.status.applied`, `typography.pageTitle`, `spacing.md`, `shadows.card`.                                                                                                             | Consistency with `specs/2026-12-03-stage-0-project-foundation/naming-conventions.md`.                                                       |
| D5  | The Stage 0 alias-proof placeholder (`src/types/index.ts` + its import in `src/app/index.tsx`) is **kept** — removal belongs to Stage 5 when real domain types land.                                                                                                                                                                                                                     | Stage 0 phase history marked it for Stage 5 removal; removing earlier would leave `src/types/` empty again.                                 |
| D6  | Components/screens consume tokens by **direct import from `@/theme`** (plain objects, no React context).                                                                                                                                                                                                                                                                                 | Simplest thing that satisfies the Phase 1.5 acceptance; context machinery is over-engineering until dark mode requires it.                  |

## Dependencies between phases

```
1.1 Colors ──→ 1.5 Theme configuration (index barrel re-exporting all token files)
1.2 Typography ────────┘
1.3 Spacing/sizing ────┤
1.4 Shadows/elevation ─┘
```

- **1.1 → 1.2/1.3/1.4**: `colors.ts` establishes the token-file pattern (export shape, doc-comment style) that the other files follow; typography references text colors.
- **1.1–1.4 → 1.5**: the barrel exists only once all four token files do; the Phase 1.5 acceptance ("no screen requires its own independent design tokens") is testable only at the end.
- **Stage 1 → Stage 2 gate**: every shared component must consume only `@/theme` tokens.
- Beyond 1.1 first, token files are independent — order 1.2 → 1.3 → 1.4 is a convention, not a hard dependency.

## External dependencies and constraints

- **`@expo-google-fonts/inter` + `expo-font`** — the only new packages; must be installed with `npx expo install` (AGENTS.md). `expo-splash-screen` (already a dependency) provides the font-loading hold.
- **Expo SDK 58** — per AGENTS.md, check https://docs.expo.dev/versions/v58.0.0/ for `expo-font` / `@expo-google-fonts` usage (hook-based `useFonts` vs splash hold) before writing `_layout.tsx`.
- Existing gates: `npm run typecheck`, `npm run lint`, `npm run format:check`, `npx expo-doctor`.

## Risks

| Risk                                                           | Mitigation                                                                                                                                    |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Hex drift from sampling a compressed PNG                       | Sample large flat regions; verify against mission §5 descriptors (lavender bg, white surfaces, purple accent) rather than exact pixel values. |
| Font loading blocks or flashes on native                       | Use the documented splash-screen hold pattern from current SDK 58 docs; verify on web render + native bundle compile.                         |
| Token names not ergonomic for Stage 2 components               | Define role-based names from the reference's own vocabulary (chip, card, badge, tabBar) so components map 1:1.                                |
| Prettier reformatting hand-tuned token tables in spec markdown | Run `npm run format` before committing; escape `                                                                                              | ` in markdown tables. |
