import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  // Declare your Neon services here
  auth: false,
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
