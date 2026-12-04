/**
 * Application-event request contracts — Stage 8 Phase 8.2c.
 *
 * The timeline create contract for Phase 9.1's "retrieve and create
 * application events" API. `eventType` stays free text per the domain model
 * (display vocabulary, not a constraint — the same rule the application_events
 * table documents, plan Group 4); the atomic status-update path does NOT use
 * this contract — its event is generated server-side (application-schemas.ts).
 */

import { z } from "zod";

import { dateStringSchema, uuidIdSchema } from "./common";

export const createApplicationEventSchema = z.object({
  applicationId: uuidIdSchema,
  eventType: z.string().min(1, "Event type is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  occurredAt: dateStringSchema,
});

export type CreateApplicationEventRequest = z.infer<typeof createApplicationEventSchema>;
