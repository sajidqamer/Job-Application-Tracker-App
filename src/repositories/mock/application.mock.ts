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
 *
 * Stage 7 (plan Group 1, D1): `list()` composes status filter + search +
 * sort in one pass; `search`/`filterByStatus`/`sortBy` are one-line
 * delegates to it with behavior identical to Stage 5. Search reads the
 * live company list (via `getCompaniesSnapshot`) so quick-added companies
 * are searchable by name. `getEventsByApplication` is the chronological
 * Phase 7.3 timeline read.
 */

import type {
  Application,
  ApplicationEvent,
  ApplicationListOptions,
  ApplicationStatus,
} from "@/types";
import type { ApplicationRepository } from "@/repositories/interfaces";
import { mockApplications } from "@/lib/mock/data/applications";
import { mockTimelineEvents } from "@/lib/mock/data/timeline-events";
import { getCompaniesSnapshot } from "./company.mock";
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

const compareByAppliedAt = (a: Application, b: Application) =>
  new Date(a.appliedAt).getTime() - new Date(b.appliedAt).getTime();

/**
 * Composed list query (plan D1) — one pass over the in-memory array:
 * status filter → search (job title + company name, case-insensitive) →
 * sort. An omitted `sort` leaves the natural (fixture) order, which keeps
 * the Stage 5 delegate behavior identical. Reads the live company list so
 * quick-added companies are searchable by name (plan Group 1).
 */
function listApplications(options?: ApplicationListOptions): Application[] {
  const { query = "", status = "all", sort } = options ?? {};
  const needle = query.trim().toLowerCase();
  const companyNameById = new Map(
    getCompaniesSnapshot().map((company) => [company.id, company.name.toLowerCase()]),
  );
  const result = applications
    .filter((a) => status === "all" || a.status === status)
    .filter(
      (a) =>
        needle === "" ||
        a.jobTitle.toLowerCase().includes(needle) ||
        (companyNameById.get(a.companyId) ?? "").includes(needle),
    );
  if (sort === "most_recent" || sort === "oldest") {
    result.sort(compareByAppliedAt);
    if (sort === "most_recent") result.reverse();
  }
  return deepCopy(result);
}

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
    return listApplications({ query });
  },

  async filterByStatus(status) {
    return listApplications({ status });
  },

  async sortBy(order) {
    return listApplications({ sort: order });
  },

  async getApplicationsByCompany(companyId) {
    return deepCopy(applications.filter((a) => a.companyId === companyId));
  },

  async list(options) {
    return listApplications(options);
  },

  async getEventsByApplication(applicationId) {
    return deepCopy(
      events
        .filter((event) => event.applicationId === applicationId)
        .sort((a, b) => new Date(a.occurredAt).getTime() - new Date(b.occurredAt).getTime()),
    );
  },
};

/** Dev-only: restore fixture state between tests (plan Group 4, D2). */
export function resetApplicationRepository(): void {
  resetApplicationState();
  applications = deepCopy(mockApplications);
  events = deepCopy(mockTimelineEvents);
}
