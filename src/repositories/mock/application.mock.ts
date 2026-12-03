/**
 * Mock application repository — Stage 5, roadmap Phase 5.2 (plan Group 4).
 *
 * In-memory state seeded from the fixtures at module load (D2: module-level
 * state, not per-call). `updateStatus` mutates the application and appends
 * the matching timeline event in the same call (mission.md §8.5). Deleting
 * an application also deletes its timeline events in-memory — production
 * semantics (events preserved or cascaded by the backend) are documented
 * here and decide nothing in the UI, which never touches events directly.
 *
 * Consumer rule (plan Group 4 gate): UI under src/app, src/components and
 * src/features imports this only through the repository interface — never
 * `@/lib/mock/data/*` directly.
 */

import type { Application, ApplicationEvent, ApplicationStatus } from "@/types";
import type { ApplicationRepository } from "@/repositories/interfaces";
import { mockApplications } from "@/lib/mock/data/applications";
import { mockCompanies } from "@/lib/mock/data/companies";
import { mockTimelineEvents } from "@/lib/mock/data/timeline-events";
import { nextApplicationId, nextEventId, resetApplicationState } from "./state";

const now = () => new Date().toISOString();

/** eventType appended for a status transition (fixtures use "submitted" for applied). */
const statusEventType: Record<ApplicationStatus, string> = {
  applied: "submitted",
  interview: "interview",
  offer: "offer",
  rejected: "rejected",
};

const statusEventTitle: Record<ApplicationStatus, string> = {
  applied: "Application submitted",
  interview: "Moved to interview",
  offer: "Offer received",
  rejected: "Application rejected",
};

/** Module-level in-memory state, seeded from fixtures. */
let applications: Application[] = structuredClone(mockApplications);
let events: ApplicationEvent[] = structuredClone(mockTimelineEvents);

const deepCopy = <T>(value: T): T => structuredClone(value);

/** Company names for search — read-only use of the company fixtures. */
let companies: { id: string; name: string }[] = deepCopy(mockCompanies);

const compareByAppliedAt = (a: Application, b: Application) =>
  new Date(a.appliedAt).getTime() - new Date(b.appliedAt).getTime();

/** Current applications-per-company count — consumed by the company mock's delete guard. */
export function countApplicationsByCompany(companyId: string): number {
  return applications.filter((a) => a.companyId === companyId).length;
}

export const mockApplicationRepository: ApplicationRepository = {
  async getAll() {
    return deepCopy(applications);
  },

  async getById(id) {
    const found = applications.find((a) => a.id === id);
    return found ? deepCopy(found) : null;
  },

  async create(input) {
    const timestamp = now();
    const application: Application = {
      ...deepCopy(input),
      id: nextApplicationId(),
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    applications.push(application);
    return deepCopy(application);
  },

  async update(id, input) {
    const index = applications.findIndex((a) => a.id === id);
    if (index === -1) return null;
    const updated: Application = {
      ...applications[index],
      ...deepCopy(input),
      updatedAt: now(),
    };
    applications[index] = updated;
    return deepCopy(updated);
  },

  async delete(id) {
    const index = applications.findIndex((a) => a.id === id);
    if (index === -1) return false;
    applications.splice(index, 1);
    // In-memory cascade: events die with the application (see file header;
    // production semantics are decided by the backend, not the UI).
    events = events.filter((event) => event.applicationId !== id);
    return true;
  },

  async updateStatus(id, status) {
    const index = applications.findIndex((a) => a.id === id);
    if (index === -1) return null;
    const timestamp = now();
    // Atomic in-memory write: mutate the application AND append the
    // matching timeline event in the same call (mission.md §8.5).
    applications[index] = { ...applications[index], status, updatedAt: timestamp };
    const event: ApplicationEvent = {
      id: nextEventId(),
      applicationId: id,
      eventType: statusEventType[status],
      title: statusEventTitle[status],
      description: `Status changed to "${status}".`,
      occurredAt: timestamp,
      createdAt: timestamp,
    };
    events.push(event);
    return deepCopy(applications[index]);
  },

  async search(query) {
    const needle = query.trim().toLowerCase();
    if (needle === "") return deepCopy(applications);
    const companyNameById = new Map(companies.map((c) => [c.id, c.name.toLowerCase()]));
    return deepCopy(
      applications.filter(
        (a) =>
          a.jobTitle.toLowerCase().includes(needle) ||
          (companyNameById.get(a.companyId) ?? "").includes(needle),
      ),
    );
  },

  async filterByStatus(status) {
    const filtered =
      status === "all" ? applications : applications.filter((a) => a.status === status);
    return deepCopy(filtered);
  },

  async sortBy(order) {
    const sorted: Application[] = [...applications];
    sorted.sort(compareByAppliedAt);
    if (order === "most_recent") sorted.reverse();
    return deepCopy(sorted);
  },

  async getApplicationsByCompany(companyId) {
    return deepCopy(applications.filter((a) => a.companyId === companyId));
  },
};

/** Dev-only: restore fixture state between tests (plan Group 4, D2). */
export function resetApplicationRepository(): void {
  resetApplicationState();
  applications = deepCopy(mockApplications);
  events = deepCopy(mockTimelineEvents);
}
