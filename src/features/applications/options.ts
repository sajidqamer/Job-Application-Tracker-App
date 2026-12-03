/**
 * Enum value arrays for Zod `z.enum(...)` — Stage 7, plan Group 3.
 *
 * Mirrors the domain model's unions (src/types/application.ts); labels for
 * display live in @/domain/application/labels.
 */
import type { EmploymentType, WorkType } from "@/types";

export const WORK_TYPES = ["remote", "hybrid", "onsite"] as const satisfies readonly WorkType[];

export const EMPLOYMENT_TYPES = [
  "full_time",
  "part_time",
  "contract",
  "internship",
] as const satisfies readonly EmploymentType[];

export const APPLICATION_STATUSES = ["applied", "interview", "offer", "rejected"] as const;
