import { Redirect } from "expo-router";
import { useSession } from "@/features/auth";

/**
 * Entry point — signed-out users are sent to sign-in; signed-in users land
 * on Home. The `(tabs)` group re-checks the session on every visit, so deep
 * links to tab routes stay gated too. Phase 8.3: the session is now the
 * real Better Auth session; while it is being restored from secure storage
 * the redirect holds (no sign-in flash on a warm session start).
 */
export default function Index() {
  const { session, sessionPending } = useSession();
  if (sessionPending) {
    return null;
  }
  return <Redirect href={session ? "/home" : "/sign-in"} />;
}
