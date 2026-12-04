/**
 * Application repository interface — Stage 5, roadmap Phase 5.2 (tech-stack.md §5).
 *
 * UI depends on this interface only; Part B supplies the Neon-backed
 * implementation. Queries (search / status filter / sort) mirror the
 * applications-list requirements (roadmap Phase 7.1).
 */

import type {
  Application,
  ApplicationEvent,
  ApplicationListOptions,
  ApplicationSortOrder,
  ApplicationStatus,
  ApplicationStatusFilter,
  CreateApplicationInput,
  UpdateApplicationInput,
} from "@/types";

export interface ApplicationRepository {
  /** All applications. */
  getAll(): Promise<Application[]>;

  /** A single application, or null when not found. */
  getById(id: string): Promise<Application | null>;

  /** Create an application; ids and create/update stamps are assigned by the repository. */
  create(input: CreateApplicationInput): Promise<Application>;

  /** Partially update an application; returns the updated record or null when not found. */
  update(id: string, input: UpdateApplicationInput): Promise<Application | null>;

  /**
   * Delete an application. Timeline events owned by the application are
   * removed with it in-memory (production semantics documented on the
   * mock implementation; history is never deleted while the application
   * itself exists).
   */
  delete(id: string): Promise<boolean>;

  /**
   * Atomic status change: mutates the application and appends the matching
   * timeline event in the same call (mission.md §8.5). Returns the updated
   * application, or null when not found.
   */
  updateStatus(id: string, status: ApplicationStatus): Promise<Application | null>;

  /** Case-insensitive search across job title and company name. */
  search(query: string): Promise<Application[]>;

  /** Filter by status ("all" disables the filter). */
  filterByStatus(status: ApplicationStatusFilter): Promise<Application[]>;

  /** Sort by appliedAt — most recent first or oldest first. */
  sortBy(order: ApplicationSortOrder): Promise<Application[]>;

  /**
   * All applications belonging to one company. This relationship query lives
   * here (not on CompanyRepository): applications are owned by companies, so
   * the owning side's repository is the natural home (plan Group 3 decision).
   */
  getApplicationsByCompany(companyId: string): Promise<Application[]>;

  /**
   * Composed list query (Stage 7, plan D1): one call applies search, status
   * filter, and sort in a single pass. Stage 5's `search`, `filterByStatus`,
   * and `sortBy` each read the full underlying table independently and do
   * not compose — chaining them loses earlier steps. This mirrors the
   * applications-list requirements (roadmap Phases 7.1/9.1); Part B
   * implements it 1:1 as one endpoint.
   */
  list(options?: ApplicationListOptions): Promise<Application[]>;

  /**
   * Chronological timeline events for one application, ascending by
   * `occurredAt` — the Phase 7.3 timeline read. Roadmap Phase 9.1 plans a
   * timeline retrieve API, so the read belongs on the interface (plan D1).
   */
  getEventsByApplication(applicationId: string): Promise<ApplicationEvent[]>;
}
