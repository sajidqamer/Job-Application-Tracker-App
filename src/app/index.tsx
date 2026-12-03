import { Redirect } from "expo-router";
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
