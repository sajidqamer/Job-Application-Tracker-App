/**
 * Repository interface barrel — Stage 5, roadmap Phase 5.2.
 *
 * Feature hooks import repository interfaces from here only.
 */

export type { ApplicationRepository } from "./application.repository";
export type { ApplicationListOptions } from "@/types";
export type {
  CompanyRepository,
  DeleteCompanyBlockedReason,
  DeleteCompanyResult,
} from "./company.repository";
export type { ProfileRepository } from "./profile.repository";
