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
 * CORS lives here because Better Auth's router serves neither preflights
 * nor `Access-Control-Allow-Origin` itself: on native, requests carry the
 * `expo-origin` header (mapped onto Origin by the expo() server plugin) and
 * no browser CORS rules apply — but the web render (and any browser client)
 * makes cross-origin fetches from the Expo dev server, which need a 204
 * preflight and CORS headers on the actual responses. Origins are gated by
 * the same rule set as `trustedOrigins` in auth.ts (keep them in sync).
 *
 * Requests are authenticated by Better Auth sessions (cookie transport
 * handled by the Expo client plugin); Stage 9 APIs re-verify identity
 * server-side per tech-stack §8.
 */

/** Mirrors the trustedOrigins rule set in auth.ts. */
const TRUSTED_ORIGIN_PATTERNS: RegExp[] = [
  /^jobapptracker:\/\//,
  /^exp:\/\//,
  /^exp\+jobapptracker:\/\//,
  /^https?:\/\/localhost(:\d+)?$/,
];

function trustedOrigin(request: Request): string | null {
  const raw = request.headers.get("origin") ?? request.headers.get("expo-origin");
  if (!raw) {
    return null;
  }
  return TRUSTED_ORIGIN_PATTERNS.some((pattern) => pattern.test(raw)) ? raw : null;
}

function corsHeaders(origin: string): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": origin,
    // Session cookies are the auth transport, so credentialed CORS is
    // required for browser clients to hold the session.
    "Access-Control-Allow-Credentials": "true",
    Vary: "Origin",
  };
}

export default {
  fetch(request: Request): Promise<Response> | Response {
    const origin = trustedOrigin(request);

    if (request.method === "OPTIONS") {
      if (!origin) {
        return new Response(null, { status: 400 });
      }
      return new Response(null, {
        status: 204,
        headers: {
          ...corsHeaders(origin),
          "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
          "Access-Control-Allow-Headers":
            "content-type, authorization, expo-origin, x-skip-oauth-proxy",
          "Access-Control-Max-Age": "86400",
        },
      });
    }

    return auth.handler(request).then((response) => {
      if (!origin) {
        return response;
      }
      const headers = new Headers(response.headers);
      for (const [name, value] of Object.entries(corsHeaders(origin))) {
        headers.set(name, value);
      }
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    });
  },
};
