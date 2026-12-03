/**
 * Company domain model — Stage 5, roadmap Phase 5.1 (tech-stack.md §6).
 */

export interface Company {
  id: string;
  name: string;
  websiteUrl?: string;
  location?: string;
  logoUrl?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

/** Fields accepted when creating a company. */
export type CreateCompanyInput = Omit<Company, "id" | "createdAt" | "updatedAt">;

/** Fields accepted when updating a company. */
export type UpdateCompanyInput = Partial<CreateCompanyInput>;
