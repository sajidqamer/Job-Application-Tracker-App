/**
 * Company form schemas — Stage 7, plan Group 3 (D3).
 *
 * First consumer is the add-application company quick-add; the company
 * add/edit form (plan Group 6) reuses the same schema.
 */
import { z } from "zod";

export const companyFormSchema = z.object({
  name: z.string().min(1, "Company name is required"),
  websiteUrl: z.union([z.literal(""), z.url("Enter a valid URL")]).optional(),
  location: z.string().optional(),
  notes: z.string().optional(),
});

export type CompanyFormValues = z.infer<typeof companyFormSchema>;
