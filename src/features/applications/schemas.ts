/**
 * Add-application form schema — Stage 7, roadmap Phase 7.2 (plan Group 3).
 *
 * Salary fields are intentionally omitted (plan D7: salary capture is a
 * later-phase scope). `jobUrl` accepts empty-or-valid-URL; `appliedAt` is
 * a non-empty date-parseable string produced by the date dialog.
 */
import { z } from "zod";

import { EMPLOYMENT_TYPES, WORK_TYPES } from "./options";

export const addApplicationSchema = z.object({
  jobTitle: z.string().min(1, "Job title is required"),
  companyId: z.string().min(1, "Select a company"),
  location: z.string().optional(),
  workType: z.enum(WORK_TYPES),
  employmentType: z.enum(EMPLOYMENT_TYPES),
  jobUrl: z.union([z.literal(""), z.url("Enter a valid URL")]).optional(),
  appliedAt: z
    .string()
    .min(1, "Application date is required")
    .refine((value) => !Number.isNaN(new Date(value).getTime()), "Enter a valid date"),
  status: z.enum(["applied", "interview", "offer", "rejected"]),
  notes: z.string().optional(),
});

export type AddApplicationFormValues = z.infer<typeof addApplicationSchema>;
