# Stage 4 — Authentication UI (Mock): Requirements & Context

## Scope

Stage 4 delivers the mock authentication experience and the static profile tab, per the
shrunk roadmap (scope reduction 2026-12-03):

- **Phase 4.1 — Sign-in screen.** Email/password sign-in with validation, visibility
  toggle, and a sign-in button. No sign-up, no forgot-password, no social sign-in.
- **Phase 4.2 — Mock session and protected navigation.** A development-only mock session
  gates the `(tabs)` group; unauthenticated users stay on sign-in.
- **Phase 4.3 — Static profile tab.** The Profile tab becomes a static mock profile card
  (avatar, name, email) with a working mock sign-out returning to sign-in.

## Explicitly out of scope (cut by the roadmap scope reduction)

- Sign-up, forgot-password, and social sign-in screens.
- Any real backend, Better Auth, Neon, or persistence beyond in-memory state.
- Settings screens — the four `settings/*` placeholder routes are **removed** from the
  route surface.
- Profile editing, change password, notification preferences, data export.

## Route-surface changes this stage owns

| Route                        | Action  | Reason                                                                                                                     |
| ---------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------- |
| `(auth)/sign-in.tsx`         | Rewrite | Becomes the real sign-in screen (was `PlaceholderScreen`)                                                                  |
| `(auth)/sign-up.tsx`         | Delete  | Cut by scope reduction                                                                                                     |
| `(auth)/forgot-password.tsx` | Delete  | Cut by scope reduction                                                                                                     |
| `settings/*` (4 files + dir) | Delete  | Phase 4.3 mandates removal                                                                                                 |
| `applications/edit/[id].tsx` | Delete  | Application edit screen cut by scope reduction (Stage 7 concern, route removed now so the surface matches the shrunk plan) |
| `(dev)/navigation.tsx`       | Update  | Remove links to deleted routes (dev-only verification tool)                                                                |

## Decisions carried in

- **D1 (Stage 4 scope):** Sign-in only. The roadmap scope reduction is the authority.
- **Stage 2 D5:** No form library yet — but tech-stack.md plans React Hook Form + Zod for
  forms. Stage 4 sign-in is the first real form; decision needed during planning (below).
- **Stage 3 D5:** Auth screens hide the native header; the sign-in screen owns its chrome.
- **Stage 3 progress note:** "Auth placeholders stay header-less — Stage 4 owns their
  navigation."

## Resolved decisions (user-confirmed 2026-12-03)

1. **Mock session shape and storage:** React context + hook in `src/features/auth/`,
   in-memory (resets on app restart — acceptable per roadmap 4.2). No Better Auth shape
   assumptions beyond a minimal `MockSession` object.
2. **Form validation approach:** React Hook Form + Zod, installed via `npx expo install`
   — the planned stack per tech-stack.md §2.1; Stage 7 forms will reuse it.
3. **Gating mechanism.** Root `index.tsx` currently routes to `(tabs)`. Gate via
   session state: signed-out users redirect to `/sign-in`; signed-in users land on Home.
   The root `src/app/index.tsx` placeholder is touched as part of this (it is Stage 3
   scaffolding that Stage 4 legitimately replaces).

## Constraints

- UI never imports mock data arrays directly — but Stage 4 predates Stage 5 repositories.
  The mock session/profile values live in `src/features/auth/` (feature logic), not in
  screens, keeping the Stage 5 repository swap clean.
- Token-only styling; reuse existing components (`TextField`, `PasswordInput`, `Button`,
  `Avatar`, `Card`, `Screen`, `ScreenHeader` where applicable).
- No new dependencies beyond the planned stack (RHF + Zod if decision 2 adopts it).
- One commit per phase; typecheck + lint + format before each commit.
