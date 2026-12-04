# Stage 8 — Neon Foundation and Authentication: Requirements & Context

> Stage: 8 (Part B — Neon Backend Development) · Date: 2026-12-04 · Branch: `feature/stage-8-neon-foundation-auth`
>
> Roadmap reference: `specs/roadmap.md` Stage 8 (Phases 8.1–8.3) · Architecture: `specs/tech-stack.md` §2.2–§2.3, §7–§8, §10 · Status source: `specs/progress.md` §4

## 1. Scope

Open Part B by standing up the Neon backend foundation and replacing the mock authentication, without touching any completed UI:

- **Phase 8.1 — Neon setup**: connect Neon MCP and verify the connection (account, projects, services); create or select the Neon project and region; create a development branch separate from production.
- **Phase 8.2 — Database schema and migrations**: configure Drizzle ORM and connectivity for the Neon Functions runtime; define tables for profiles, companies, applications, and application_events (foreign keys, ownership, constraints, indexes per tech-stack §7); create versioned migrations and apply them to the development branch; keep database credentials and secrets server-side; establish Zod request/response validation.
- **Phase 8.3 — Better Auth (email/password)**: enable Neon Managed Better Auth; verify the Expo/React Native client, session transport, and secure persistence; implement registration, sign-in, sign-out, and session persistence across app restarts; replace mock authentication with real session-based route protection.

**Acceptance (roadmap):** the Neon environment is operational, migrations are reproducible, and email/password authentication replaces the mock session without disturbing the UI.

## 2. In / Out of Scope

**In scope**

- Neon project + development branch (via Neon MCP, which is already connected as a plugin in this environment).
- `backend/` workspace per tech-stack §3 (`functions/`, `db/schema/`, `db/migrations/`, `lib/`, `types/`) — populated only to the depth Phase 8.2 requires.
- Drizzle schema + versioned Drizzle Kit migrations for the four domain tables, applied to the development branch and verified via MCP inspection.
- Server-side environment/credential layout (no connection strings in the mobile app; mobile talks only to Neon Functions APIs from Stage 9).
- Zod validation layer for future request/response contracts.
- Neon Managed Better Auth (email/password only), Expo client wiring, secure session persistence (Expo SecureStore), and swapping the Stage 4 mock session behind the same minimal session shape.

**Out of scope**

- Backend APIs for companies/applications/timeline/dashboard — Phase 9.1.
- Mock repository swap (`src/repositories/neon/`) — Phase 9.2. Stage 8 replaces only the **auth** mock; data stays on the Stage 5 mock repositories.
- Profile avatar upload (Object Storage) — Phase 9.3.
- Forgot-password, social/Google/Apple sign-in — cut by the 2026-12-03 scope reduction (roadmap §Part A note; email/password only).
- Realtime and AI Gateway — explicitly cut by the Part B scope note.
- Cross-user security testing and release builds — Phase 9.4 quality gate.
- Any redesign of completed screens — the sign-in/sign-up/profile screens keep their Stage 4 visuals; only the session plumbing underneath changes.

## 3. Dependencies

### On completed stages (all satisfied)

| Dependency                                                                                                                                      | Source           | Status |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | ------ |
| Design tokens and completed UI (sign-in/sign-up/profile screens)                                                                                | Stages 1–4       | ✅     |
| Mock session + route guards (`useMockSession`, root `index.tsx` redirect, `(tabs)/_layout.tsx` guard) — the seam Phase 8.3 replaces             | Stage 4          | ✅     |
| Repository interfaces (`ApplicationRepository`, `CompanyRepository`, `ProfileRepository`) — the seam Phase 9.2 will swap (untouched this stage) | Stage 5          | ✅     |
| Domain types (`Application`, `Company`, `ApplicationEvent`, `UserProfile` + `Create/Update` inputs) — source of truth for the DB column mapping | Stage 5          | ✅     |
| RHF + Zod validation idiom (`src/features/*/schemas.ts`) — the pattern the backend Zod layer mirrors                                            | Stages 4, 7      | ✅     |
| Part A completion gate passed — the Part B hard boundary is open                                                                                | Stage 7 closeout | ✅     |

### Phase-to-phase dependencies within Stage 8

```
Group 1 — branch + working-tree fold-in (neon.ts, @neon/* deps)
    |
    v
Group 2 — Phase 8.1: Neon project + dev branch (MCP verify → project/region → branch)
    |            |
    |            +-------------------------------------+
    v                                                  v
Group 3 — Phase 8.2a: Drizzle + driver + env/tooling   Group 6 prerequisites (Managed Auth is a
    |                                     project service; provisioning may start after 8.1)
    v
Group 4 — Phase 8.2b: schema + migrations (needs 8.1 branch + 8.2a tooling)
    |
    v
Group 5 — Phase 8.2c: Zod validation layer (needs schema shapes)
    |
    v
Group 6 — Phase 8.3: Managed Better Auth (needs 8.1 project; user-id type decision feeds 8.4→8.2 alignment; mock session swap last)
    |
    v
Group 7 — Stage closeout: full gate + auth-flow verification + progress tracker + PR
```

Key constraints encoded above:

1. **8.2 depends on 8.1** — the schema/migrations have no target until the project and development branch exist.
2. **8.3 depends on 8.1** (Managed Better Auth is provisioned on the project) and **softly on 8.2** for the user-id type: the domain tables' `user_id` column must match Better Auth's user id type (tech-stack §7 "one consistent user ID type matching Better Auth"), so the schema's `user_id` typing is finalized against the provisioned auth tables in Group 4, before Group 6 swaps the session.
3. **The mock session swap is the last implementation step** of Group 6 — the UI screens keep working (on mock data with a real session) until Stage 9 replaces the repositories.
4. **Downstream:** Stage 9.1 (APIs) needs 8.2's schema + 8.3's server-side session verification; 9.2 (repo swap) needs both; 9.4's cross-user tests need the ownership columns created here.

### Environment / working-tree state

- Neon MCP plugin tools are available in this session (connection to be verified against the account in Group 2).
- Uncommitted on `master`: `neon.ts` (Neon init config, `auth: false`), `@neon/config` + `@neon/env` in `package.json`/lockfile, `.gitignore` `.neon` entry. **User decision (2026-12-04):** fold these into the Stage 8 branch as the Group 1 opening commit — nothing lands on master directly. `.claude/settings.json` stays uncommitted (local tooling config, same precedent as Stage 7).

## 4. Decisions & Constraints Carried Forward

- **D1 — Repository seam untouched:** Stage 8 does not create `src/repositories/neon/`. Data continues through the mock repositories; only authentication becomes real. This keeps the stage small and the UI provably undisturbed.
- **D2 — Session shape continuity:** the Stage 4 `MockSession` was deliberately minimal with no Better Auth assumptions; the real session hook (Group 6) must expose the same minimal shape so the route guards and profile card compile unchanged.
- **D3 — Credentials server-side only:** DATABASE_URL and auth secrets live in server-side env config (Neon Functions / backend env). The mobile app never sees a connection string (tech-stack §12).
- **D4 — Drizzle + Neon Functions compatibility:** the final database driver must be compatible with the Neon Functions runtime (tech-stack §2.3); verify the runtime's driver guidance in Group 3 before committing to `@neondatabase/serverless` vs node-postgres.
- **D5 — Dev branch separation:** all migration work applies to a Neon development branch, never the production/default branch (tech-stack §10 MCP rules).
- **D6 — Atomicity groundwork:** the schema must support the atomic status-update + timeline-append transaction (tech-stack §7), though the transaction itself is exercised in Stage 9.
- **D7 — Email/password only:** no forgot-password, no social sign-in (scope reduction).

## 5. Risks

| Risk                                                                   | Mitigation                                                                                                                                                         |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Better Auth native (Expo) integration differs from browser assumptions | Roadmap/tech-stack require verifying current Neon Managed Better Auth + Better Auth Expo docs in Group 6 before implementing; the neon-auth skill is the reference |
| Driver/runtime mismatch                                                | Verify Neon Functions runtime guidance in Group 3 before choosing the driver (D4)                                                                                  |
| `user_id` type mismatch between auth tables and domain tables          | Finalize `user_id` typing in Group 4 only after inspecting the provisioned auth user table via MCP                                                                 |
| Migration drift between dev branch and future production               | Versioned Drizzle Kit migrations committed to git; reproducible apply documented in validation.md                                                                  |
| Mock-session swap breaking route guards                                | Session hook keeps the minimal shape (D2); guard bundles re-verified in Group 6/7 exactly as Stage 4 proved them                                                   |
