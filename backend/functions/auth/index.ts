import { auth } from "./auth";

/**
 * Neon Function entry — Stage 8 Phase 8.3.
 *
 * A function is any default export with a `fetch(request)` method returning
 * a `Response` (neon-functions skill). Better Auth's `handler` is exactly
 * that shape: the whole function surface is the Better Auth API
 * (`/sign-in/email`, `/sign-up/email`, `/get-session`, `/sign-out`, …),
 * which the Expo client talks to directly.
 *
 * Requests are authenticated by Better Auth sessions (cookie transport
 * handled by the Expo client plugin); Stage 9 APIs re-verify identity
 * server-side per tech-stack §8 ("All protected backend requests must
 * derive the user identity from a verified authentication session").
 */
export default {
  fetch: (request: Request): Promise<Response> | Response => auth.handler(request),
};
