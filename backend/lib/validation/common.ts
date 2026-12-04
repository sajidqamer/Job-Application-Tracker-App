/**
 * Shared validation primitives — Stage 8 Phase 8.2c.
 *
 * Small pieces reused across the request-contract files: domain id shape,
 * the empty-or-URL idiom, and the date-parseable string rule. Error messages
 * mirror the app form idiom (the src/features form schemas) so Stage 9 responses
 * read the same as client-side errors.
 */

import { z } from "zod";

/** Domain id — all four tables key domain entities by UUID (tech-stack §7). */
export const uuidIdSchema = z.uuid("Invalid id");

/**
 * Optional URL that also accepts "" — the app form idiom
 * (src/features/{applications,companies}/schemas.ts): empty input means
 * "no URL", not "invalid".
 */
export const optionalUrlSchema = z.union([z.literal(""), z.url("Enter a valid URL")]).optional();

/**
 * Non-empty, date-parseable string — mirrors the app form's `appliedAt`
 * rule. Timestamps are stored as `timestamptz` (plan Group 4); the client
 * sends an ISO-style string the server parses.
 */
export const dateStringSchema = z
  .string()
  .min(1, "Required")
  .refine((value) => !Number.isNaN(new Date(value).getTime()), "Invalid date");
