/**
 * Application repository interface — Stage 5, roadmap Phase 5.2 (tech-stack.md §5).
 *
 * UI depends on this interface only; Part B supplies the Neon-backed
 * implementation. Queries (search / status filter / sort) mirror the
 * applications-list requirements (roadmap Phase 7.1).
 */

import type {
  Application,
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
}
