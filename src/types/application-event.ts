/**
 * Application timeline event domain model — Stage 5, roadmap Phase 5.1
 * (tech-stack.md §6).
 *
 * Historical events are never deleted (mission.md §8.6); a status change
 * appends a new event (mission.md §8.5).
 */

export interface ApplicationEvent {
  id: string;
  applicationId: string;
  /** Free-form event kind, e.g. "submitted" | "reviewed" | "interview" | "offer" | "rejected". */
  eventType: string;
  title: string;
  description?: string;
  occurredAt: string;
  createdAt: string;
}

/** Fields accepted when appending a timeline event. */
export type CreateApplicationEventInput = Omit<ApplicationEvent, "id" | "createdAt">;
