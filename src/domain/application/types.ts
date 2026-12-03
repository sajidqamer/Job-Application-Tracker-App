/**
 * Application domain type surface — Stage 5, roadmap Phase 5.1.
 *
 * Re-exports only (per plan Group 1): domain logic (repository calls,
 * dashboard helpers) lands with the Stage 6–7 feature hooks.
 */
export type {
  ApplicationStatus,
  WorkType,
  EmploymentType,
  Application,
  CreateApplicationInput,
  UpdateApplicationInput,
  ApplicationSortOrder,
  ApplicationStatusFilter,
  ApplicationEvent,
  CreateApplicationEventInput,
} from "@/types";
