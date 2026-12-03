/**
 * Company repository interface — Stage 5, roadmap Phase 5.2 (tech-stack.md §5).
 *
 * Delete-safe semantics (roadmap Phase 7.7): deleting a company that still
 * has applications must fail with a typed result the UI can render, rather
 * than throwing. Applications-per-company counts live on the application
 * repository (`getApplicationsByCompany`) — see that file's decision note.
 */

import type { Company, CreateCompanyInput, UpdateCompanyInput } from "@/types";

/** Why a company delete was refused. */
export type DeleteCompanyBlockedReason = "has_applications";

export type DeleteCompanyResult =
  { ok: true } | { ok: false; reason: DeleteCompanyBlockedReason; applicationCount: number };

export interface CompanyRepository {
  /** All companies. */
  getAll(): Promise<Company[]>;

  /** A single company, or null when not found. */
  getById(id: string): Promise<Company | null>;

  /** Case-insensitive search by company name. */
  search(query: string): Promise<Company[]>;

  /** Create a company; ids and create/update stamps are assigned by the repository. */
  create(input: CreateCompanyInput): Promise<Company>;

  /** Partially update a company; returns the updated record or null when not found. */
  update(id: string, input: UpdateCompanyInput): Promise<Company | null>;

  /**
   * Delete a company. Refused (typed result, no throw) when the company
   * still has related applications.
   */
  delete(id: string): Promise<DeleteCompanyResult>;
}
