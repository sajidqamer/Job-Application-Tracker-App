import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

/**
 * Better Auth client — Stage 8 Phase 8.3.
 *
 * Talks to the self-managed Better Auth server hosted on the `auth` Neon
 * Function (backend/functions/auth/) using the official Better Auth Expo
 * integration: the `expoClient` plugin carries the session cookie from
 * `expo-secure-store` on every request (`credentials: "omit"` — native
 * fetch's cookie jar is not relied on) and caches session data so a
 * restart restores the session without a loading flash. Email/password
 * sign-in does not use the deep-link scheme; the scheme matters only for
 * redirect-based flows and as the `expo-origin` the server validates
 * against `trustedOrigins`.
 */

/** Public HTTPS URL of the `auth` Neon Function (not a credential). */
const DEV_AUTH_API_URL = "https://br-royal-sky-beo81k44-auth.compute.c-9.us-east-2.aws.neon.tech";

/**
 * expo-secure-store is unavailable on web; the web render (SSR shells and
 * dev-server route walks) only needs the client to construct without
 * throwing. A no-op shim keeps a single client shape across platforms.
 */
const webStorageShim: Pick<
  typeof SecureStore,
  "setItem" | "setItemAsync" | "getItem" | "getItemAsync"
> = {
  setItem: () => undefined,
  setItemAsync: async () => undefined,
  getItem: () => null,
  getItemAsync: async () => null,
};

export const authClient = createAuthClient({
  // Override per environment via Expo public env; the dev-branch Function
  // URL is the Stage 8 default. Stage 9/9.4 owns per-environment values.
  baseURL: process.env.EXPO_PUBLIC_AUTH_API_URL ?? DEV_AUTH_API_URL,
  plugins: [
    expoClient({
      // Must match the `scheme` in app.json.
      scheme: "jobapptracker",
      storagePrefix: "jobapptracker",
      storage: Platform.OS === "web" ? webStorageShim : SecureStore,
    }),
  ],
});
