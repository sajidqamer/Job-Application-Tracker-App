/**
 * companies table — Stage 8 Phase 8.2b (tech-stack.md §7).
 *
 * Domain ids are UUIDs (`gen_random_uuid()`); `user_id` is the Better Auth
 * user id (text) with an ownership FK to profiles.id. The (id, user_id)
 * unique index is the FK target for applications' composite
 * (company_id, user_id) foreign key — the database-level guard against
 * cross-user company references (tech-stack.md §7).
 */

import { index, pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";

import { profiles } from "./profiles";

export const companies = pgTable(
  "companies",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    websiteUrl: text("website_url"),
    location: text("location"),
    /** Object-storage key for the logo, never a public URL. */
    logoKey: text("logo_key"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    // A UNIQUE constraint (not an index) so it exists inside CREATE TABLE —
    // the composite FK from applications needs it at FK-creation time.
    unique("companies_id_user_id_key").on(table.id, table.userId),
    index("companies_user_id_idx").on(table.userId),
  ],
);
