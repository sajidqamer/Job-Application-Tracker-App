import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  // Managed Better Auth is provisioned on the branches (from the Neon init)
  // but is deliberately NOT used by the app: its client packages are
  // web-only and its server plugin set cannot serve Better Auth's Expo
  // integration. The app authenticates against the self-managed Better Auth
  // server deployed by the `auth` function below (Stage 8 decision, see
  // specs/progress.md §7). The managed service stays enabled-but-unused.
  auth: false,
  functions: {
    // slug is the permanent identity in the invocation URL — ^[a-z0-9]{1,20}$
    auth: {
      name: "better auth",
      source: "backend/functions/auth/index.ts",
      env: {
        BETTER_AUTH_SECRET: { value: process.env.BETTER_AUTH_SECRET, required: true },
        // Public invocation URL of this function — no path suffix; the
        // Better Auth handler serves every path from the function root.
        BETTER_AUTH_URL: { value: process.env.BETTER_AUTH_URL, required: true },
      },
    },
  },
  // Branch policy: per-branch tuning
  branch: (branch) => {
    if (branch.isDefault) {
      // Default branch: no overrides, uses project defaults
      return {};
    }
    if (!branch.exists) {
      // Dedicated long-lived dev branch: Stage 8–9 work spans multiple days, so
      // give it a longer TTL than scratch branches (7d could delete it mid-stage).
      if (branch.name === "development") {
        return { ttl: "30d" };
      }
      // Other new non-default branches: scratch branches auto-expire
      // Run `neon checkout <name>` to create a new branch with these settings
      return { ttl: "7d" };
    }
    // Existing branch: no changes
    return {};
  },
});
