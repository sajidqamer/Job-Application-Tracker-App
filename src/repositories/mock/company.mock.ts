/**
 * Mock company repository — Stage 5, roadmap Phase 5.2 (plan Group 4).
 *
 * Seeded from the company fixtures; in-memory module-level state (D2).
 * Delete is guarded (roadmap Phase 7.7): a company with related
 * applications returns a typed error result so Stage 7.7 can render a
 * safe message instead of catching an exception.
 */

import type { Company } from "@/types";
import type { CompanyRepository } from "@/repositories/interfaces";
import { mockCompanies } from "@/lib/mock/data/companies";
import { countApplicationsByCompany } from "./application.mock";
import { nextCompanyId, resetCompanyState } from "./state";

const now = () => new Date().toISOString();

let companies: Company[] = structuredClone(mockCompanies);

const deepCopy = <T>(value: T): T => structuredClone(value);

/**
 * Snapshot of the live company state — Stage 7, plan Group 1. Consumed by
 * the application mock's search so quick-added companies are searchable by
 * name. The reverse cross-module import of `countApplicationsByCompany`
 * makes this a module cycle; it is safe because both helpers are called
 * only after both modules finish evaluating (never at module top level).
 */
export function getCompaniesSnapshot(): Company[] {
  return deepCopy(companies);
}

export const mockCompanyRepository: CompanyRepository = {
  async getAll() {
    return deepCopy(companies);
  },

  async getById(id) {
    const found = companies.find((c) => c.id === id);
    return found ? deepCopy(found) : null;
  },

  async search(query) {
    const needle = query.trim().toLowerCase();
    if (needle === "") return deepCopy(companies);
    return deepCopy(companies.filter((c) => c.name.toLowerCase().includes(needle)));
  },

  async create(input) {
    const timestamp = now();
    const company: Company = {
      ...deepCopy(input),
      id: nextCompanyId(),
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    companies.push(company);
    return deepCopy(company);
  },

  async update(id, input) {
    const index = companies.findIndex((c) => c.id === id);
    if (index === -1) return null;
    const updated: Company = {
      ...companies[index],
      ...deepCopy(input),
      updatedAt: now(),
    };
    companies[index] = updated;
    return deepCopy(updated);
  },

  async delete(id) {
    // Guarded delete: count related applications before removing.
    const applicationCount = countApplicationsByCompany(id);
    if (applicationCount > 0) {
      return { ok: false, reason: "has_applications", applicationCount };
    }
    const index = companies.findIndex((c) => c.id === id);
    if (index === -1) return { ok: true };
    companies.splice(index, 1);
    return { ok: true };
  },
};

/** Dev-only: restore fixture state between tests (plan Group 4, D2). */
export function resetCompanyRepository(): void {
  resetCompanyState();
  companies = deepCopy(mockCompanies);
}
