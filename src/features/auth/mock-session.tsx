import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

/**
 * Stage 4 mock session (roadmap Phase 4.2).
 *
 * Development-only authentication state. Deliberately minimal — no Better Auth
 * shape assumptions — so Part B (Stage 8.3) can replace this provider with a
 * real session without touching consumers. In-memory by design: it resets on
 * app restart, which the roadmap explicitly allows.
 */

export interface MockSession {
  userId: string;
  email: string;
  name: string;
}

/** Static mock profile backing the sign-in and profile tab until Stage 5 repositories. */
export const MOCK_PROFILE = {
  userId: "mock-user-1",
  email: "alex.rivera@example.com",
  name: "Alex Rivera",
} as const;

interface MockSessionContextValue {
  session: MockSession | null;
  /** Signs in the mock user; sign-up may override the display name/email. */
  signIn: (profile?: { name?: string; email?: string }) => void;
  signOut: () => void;
}

const MockSessionContext = createContext<MockSessionContextValue | null>(null);

export function MockSessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<MockSession | null>(null);

  // Any valid form submit signs the mock user in; sign-up (Phase 4.1b)
  // passes the entered name/email through until Stage 5 repositories
  // replace this layer.
  const signIn = useCallback(
    (profile?: { name?: string; email?: string }) =>
      setSession({
        ...MOCK_PROFILE,
        name: profile?.name ?? MOCK_PROFILE.name,
        email: profile?.email ?? MOCK_PROFILE.email,
      }),
    [],
  );
  const signOut = useCallback(() => setSession(null), []);

  const value = useMemo(() => ({ session, signIn, signOut }), [session, signIn, signOut]);

  return <MockSessionContext.Provider value={value}>{children}</MockSessionContext.Provider>;
}

export function useMockSession(): MockSessionContextValue {
  const ctx = useContext(MockSessionContext);
  if (!ctx) {
    throw new Error("useMockSession must be used inside <MockSessionProvider>");
  }
  return ctx;
}
