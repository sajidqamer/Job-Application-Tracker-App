/**
 * Drizzle schema barrel — Stage 8 Phase 8.2b; Better Auth tables added in
 * Phase 8.3.
 *
 * drizzle-kit resolves `schema: ./db/schema` as a directory, but Stage 9
 * code imports through this barrel for consistent module boundaries.
 */

export * from "./application-events";
export * from "./applications";
export * from "./better-auth";
export * from "./companies";
export * from "./profiles";
