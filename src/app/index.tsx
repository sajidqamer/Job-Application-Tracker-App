import { Redirect } from "expo-router";

// Path-alias proof (Stage 0, Phase 0.2): resolves `@/*` → `./src/*`.
// Remove together with src/types/index.ts in Stage 5 when real domain types land.
import "@/types";
import { useMockSession } from "@/features/auth";

/**
 * Entry point (Stage 4, Phase 4.2): signed-out users are sent to sign-in;
 * signed-in users land on Home. The `(tabs)` group re-checks the session
 * on every visit, so deep links to tab routes stay gated too.
 */
export default function Index() {
  const { session } = useMockSession();
  return <Redirect href={session ? "/home" : "/sign-in"} />;
}
