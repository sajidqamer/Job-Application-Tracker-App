import { drizzle } from "drizzle-orm/node-postgres";
import { betterAuth } from "better-auth";
import { expo } from "@better-auth/expo";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { attachDatabasePool } from "@neon/functions";
import { Pool } from "pg";

import { user, session, account, verification } from "../../db/schema/better-auth";

/**
 * Better Auth instance — Stage 8 Phase 8.3.
 *
 * Self-managed Better Auth (user decision, 2026-12-04): Neon Managed Better
 * Auth cannot serve the native Expo app — its client packages are web-only
 * (no React Native export on @neon/auth) and its fixed server plugin set has
 * no `expo()` plugin, which Better Auth's official Expo integration requires
 * server-side. The neon-auth skill routes that case to self-managed Better
 * Auth keeping Lakebase Postgres, hosted here on a Neon Function next to the
 * dev-branch database (tech-stack §2.3 "no separate backend server unless a
 * concrete requirement cannot be handled appropriately by Neon Functions").
 *
 * Email/password only (Stage 8 D7) — no forgot-password, no social sign-in.
 *
 * The runtime injects `DATABASE_URL` (pooled) automatically on a Neon
 * branch; the pool is created once at module scope with a small `max` and
 * handed to `attachDatabasePool` so idle disconnects cannot crash the
 * isolate (neon-functions skill, Connecting to Postgres).
 */
const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
attachDatabasePool(pool);
const db = drizzle(pool);

/**
 * `baseURL` is the function's public invocation URL (no path suffix — the
 * Better Auth handler serves every path from the function root), passed
 * explicitly through the declared `BETTER_AUTH_URL` Function env. A first
 * deploy relying on the injected branch vars left Better Auth on its
 * default `/api/auth` base; the declared value is deterministic.
 * Locally (schema generation, `neon dev` without a value) it falls back to
 * Better Auth's default.
 */
export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  // basePath stays Better Auth's default (`/api/auth`): the CLIENT derives
  // its request path the same way (baseURL + default `/api/auth` + route),
  // so both sides must agree. An earlier `basePath: ""` attempt made the
  // function serve `/sign-up/email` at the root while the app called
  // `/api/auth/sign-up/email` — every client request 404'd (function
  // request logs, 2026-12-04). The function root still routes everything
  // to the handler; the API lives under `/api/auth/*` by contract.
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: { user, session, account, verification },
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [expo()],
  // The Expo client sends `expo-origin` (mapped onto Origin by the expo()
  // server plugin) instead of a real Origin header. Trusted origins must
  // cover every dev context the app runs in:
  // - `jobapptracker://` — the app's deep-link scheme (dev/production builds)
  // - `exp://…` — Expo Go on a device/emulator (dev server URL)
  // - `exp+jobapptracker://…` — expo-dev-client scheme form
  // - `http://localhost:<port>` — the web render (expoClient derives the
  //   origin from the running dev server there)
  trustedOrigins: [
    "jobapptracker://",
    "jobapptracker://*",
    "exp://",
    "exp://**",
    "exp+jobapptracker://",
    "exp+jobapptracker://**",
    "http://localhost:*",
    "http://localhost:**",
    "https://localhost:*",
    "https://localhost:**",
  ],
});
