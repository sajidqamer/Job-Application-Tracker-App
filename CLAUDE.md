# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

AGENTS.md contains the Expo/RN-specific rules (Expo version checks, `npx expo install`, Continuous Native Generation, Expo Router conventions). This file covers what AGENTS.md does not.

## Project state

This is a **Job Application Tracker** — an Expo/React Native (iOS + Android) app in a strict **UI-first development strategy**. Read `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`, and `specs/progress.md` before starting any new stage or phase. The roadmap defines numbered stages (0–20); `specs/progress.md` tracks which stage/phase is current and must be **updated after every completed phase** (it is the project's source of truth for status).

Current status: Part A (UI with mock data) — Stage 0. Part B (Neon backend) is a **hard boundary**: do not connect Neon, Better Auth, or any real backend until ALL Part A stages are complete.

## Commands

npm (not bun — `package-lock.json` is present, no `bun.lock`):

```bash
npx expo start              # dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck (strict mode is on)
npx expo install <package>  # ALWAYS install deps this way, never npm/yarn add
```

Run lint and typecheck before declaring any task done. No test suite is configured yet (roadmap calls for Jest + React Native Testing Library later).

## Architecture

The controlling architecture decision is **repository-pattern data access so mock → real backend swap requires no UI rewrites**:

```
Screen → Feature Hook → Repository Interface → Mock Repository → Mock Data
```

Planned structure (see specs/tech-stack.md §3 for the full tree):

- `src/app/` — Expo Router routes only (screens, `_layout.tsx`). Route groups `(auth)/`, `(tabs)/`, plus `applications/`, `companies/` detail routes.
- `src/features/<domain>/` — per-domain hooks and logic (auth, dashboard, applications, companies, profile). Business logic stays out of presentation components.
- `src/components/ui/` and `src/components/layout/` — shared reusable components built from one design system (Stage 1 tokens; never define per-screen design tokens).
- `src/repositories/` — `interfaces/`, `mock/` (Part A), later `neon/` (Part B). UI never imports mock data arrays directly — only through repository interfaces.
- `src/lib/mock/data/` — realistic fixtures, isolated from UI.
- `src/domain/`, `src/theme/`, `src/types/`, `src/hooks/`.

Path aliases: `@/*` → `src/*`, `@/assets/*` → `assets/*`.

## Domain rules that constrain implementation

- Dashboard metrics are always **derived from application records**, never hardcoded.
- Changing an application status must atomically append a timeline event; historical timeline events are never deleted.
- Every application belongs to a company; destructive actions require confirmation; forms must validate (React Hook Form + Zod planned).
- Application statuses: applied / interview / offer / rejected. Work types: remote / hybrid / onsite. Employment types: full_time / part_time / contract / internship.
- The UI reference design is `design/job app tracker reference.png`; visual direction is light lavender background, white surfaces, purple accent, rounded cards.
- Never modify unrelated screens/features; one roadmap phase at a time; mark a phase complete only after its acceptance criteria pass.
