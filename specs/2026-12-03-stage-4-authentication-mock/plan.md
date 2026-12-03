# Stage 4 — Authentication UI (Mock): Implementation Plan

> Build order follows the dependency chain: the session (4.2's core) is needed by the
> sign-in screen's submit action and by gating, so the session primitive lands first
> (Group 1), then the sign-in screen (Group 2), then gating + profile (Groups 3–4), then
> route cleanup and closeout (Groups 5–6). Route deletions happen in Group 5 so the dev
> navigation hub keeps working throughout Groups 1–4.

## Group 1 — Mock session foundation (Phase 4.2 core, built first)

Dependencies: none (existing `src/features/auth/` skeleton only).

1. Resolve requirements.md decision 1 and 2 (session shape; RHF+Zod or local validation) —
   ask the user if either is load-bearing.
2. Create `src/features/auth/` mock session:
   - Minimal `MockSession` type (`{ userId, email, name }`-ish — no Better Auth shape
     assumptions).
   - React context provider + `useMockSession()` hook (in-memory state; resets on app
     restart — acceptable per roadmap 4.2).
   - `signIn(email)` / `signOut()` actions.
3. Mount the provider at the app root (`src/app/_layout.tsx`).
4. Typecheck, lint, format; commit `feat(4.2): mock session foundation`.

## Group 2 — Sign-in screen (Phase 4.1)

Dependencies: Group 1 (submit calls `signIn`).

1. Rewrite `(auth)/sign-in.tsx`: welcome graphic area (token-styled placeholder block /
   Lucide icon — reference design has no auth screen mock; keep minimal), email input,
   password input with visibility toggle, sign-in button.
2. Validation per roadmap 4.1: email required + format check, password required.
   Wire through the decision-2 mechanism (RHF+Zod or local state).
3. Submit: call `signIn`, navigate into `(tabs)` (home).
4. Keep `(auth)/_layout.tsx` Stack as-is (headerShown: false already).
5. Typecheck, lint, format; commit `feat(4.1): sign-in screen`.

## Group 3 — Protected navigation (Phase 4.2 completion)

Dependencies: Groups 1–2.

1. Gate the `(tabs)` group: unauthenticated users are redirected to `/sign-in`
   (in the root `index.tsx` or a `(tabs)/_layout.tsx` redirect — pick one consistent
   mechanism).
2. Signed-in users from a fresh boot land on the tabs (session is in-memory; fresh boot
   means signed-out — verify the redirect happens, not that persistence exists).
3. Verify deep links to tab routes are gated the same way.
4. Typecheck, lint, format; commit `feat(4.2): protected navigation gate`.

## Group 4 — Static profile tab (Phase 4.3)

Dependencies: Group 1 (`signOut` action).

1. Rewrite `(tabs)/profile.tsx`: static mock profile card — avatar (initials), name,
   email, mock sign-out button.
2. Sign-out clears the session and returns the user to `/sign-in`.
3. Values come from `src/features/auth/` mock profile data, not inline in the screen.
4. Typecheck, lint, format; commit `feat(4.3): static profile tab`.

## Group 5 — Route-surface cleanup

Dependencies: Groups 2–4 (so deleted routes are no longer referenced by live screens).

1. Delete `(auth)/sign-up.tsx`, `(auth)/forgot-password.tsx`.
2. Delete `src/app/settings/` (all four files).
3. Delete `src/app/applications/edit/` (edit screen cut by scope reduction).
4. Update `(dev)/navigation.tsx`: remove links to deleted routes; add a sign-in link if
   useful for the Stage 4/11 verification walks.
5. Grep for dangling imports/links to deleted routes.
6. Typecheck, lint, format; commit `refactor(4.x): remove routes cut by scope reduction`.

## Group 6 — Stage closeout

Dependencies: Groups 1–5.

1. Run the full `validation.md` gate (every check in that file).
2. Manual QA walk: fresh boot → gated to sign-in → invalid submit blocked → valid
   sign-in → tabs reachable → profile → sign-out → back at sign-in.
3. Update `specs/progress.md`: Stage 4 → Completed; §5 tracker, §6 history, §7 decisions.
4. PR to `master` (merge only after the gate passes).
