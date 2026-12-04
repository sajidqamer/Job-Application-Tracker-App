/**
 * application_events table — Stage 8 Phase 8.2b (tech-stack.md §7).
 *
 * Historical events are never deleted by the app (mission.md §8.6); they go
 * away only with their owning application, via the composite
 * (application_id, user_id) foreign key's ON DELETE CASCADE — the same
 * cascade the Stage 5 mock repository documents. `event_type` stays free
 * text per the domain model (it is display vocabulary, not a constraint).
 */

import { foreignKey, index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

import { applications } from "./applications";
import { profiles } from "./profiles";

export const applicationEvents = pgTable(
  "application_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    applicationId: uuid("application_id").notNull(),
    eventType: text("event_type").notNull(),
    title: text("title").notNull(),
    description: text("description"),
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("application_events_user_id_idx").on(table.userId),
    // Timeline reads are per-application in chronological order.
    index("application_events_application_id_idx").on(table.applicationId, table.occurredAt),
    // Cross-user application reference guard; events cascade with their app.
    foreignKey({
      name: "application_events_application_user_fk",
      columns: [table.applicationId, table.userId],
      foreignColumns: [applications.id, applications.userId],
    }).onDelete("cascade"),
  ],
);
