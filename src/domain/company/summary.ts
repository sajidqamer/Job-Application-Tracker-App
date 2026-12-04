/**
 * Company list summary — Stage 7, plan Group 1 (Phase 7.5 data shape).
 *
 * Pure derivation from records only (no repository calls — callers pass
 * both lists): per-company application count and the most recent
 * `appliedAt` across that company's applications.
 */

import type { Application, Company } from "@/types";

export type CompanySummary = {
  company: Company;
  /** Related applications across all statuses. */
  applicationCount: number;
  /** Most recent `appliedAt` among the related applications, or null when none. */
  lastApplicationAt: string | null;
};

/** Group applications by owning company, preserving the companies' order. */
export function summarizeCompanies(
  companies: Company[],
  applications: Application[],
): CompanySummary[] {
  const byCompany = new Map<string, Application[]>();
  for (const application of applications) {
    const related = byCompany.get(application.companyId);
    if (related) related.push(application);
    else byCompany.set(application.companyId, [application]);
  }

  return companies.map((company) => {
    const related = byCompany.get(company.id) ?? [];
    const lastApplicationAt =
      related.length === 0
        ? null
        : related.reduce(
            (latest, a) => (new Date(a.appliedAt) > new Date(latest) ? a.appliedAt : latest),
            related[0].appliedAt,
          );
    return { company, applicationCount: related.length, lastApplicationAt };
  });
}
