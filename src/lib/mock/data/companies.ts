/**
 * Company fixtures — Stage 5, roadmap Phase 5.2 (plan Group 2).
 *
 * ≥ 6 realistic companies with varied locations, websites, and notes;
 * stable ids referenced by the application fixtures. Dates are ISO-8601
 * strings; `createdAt` reflects how long the company has been tracked.
 */

import type { Company } from "@/types";

export const mockCompanies: Company[] = [
  {
    id: "company-001",
    name: "Lumen Systems",
    websiteUrl: "https://lumensystems.com",
    location: "Berlin, Germany",
    notes:
      "Infrastructure tooling company. Referral from Lena (ex-colleague) on their platform team.",
    createdAt: "2026-09-14T09:00:00.000Z",
    updatedAt: "2026-11-02T10:15:00.000Z",
  },
  {
    id: "company-002",
    name: "Northwind Analytics",
    websiteUrl: "https://northwindanalytics.io",
    location: "Remote (EU)",
    notes:
      "Data-visualisation startup, ~80 people. Applied via their careers page; recruiter Aria contacted me once.",
    createdAt: "2026-09-28T11:30:00.000Z",
    updatedAt: "2026-11-20T08:40:00.000Z",
  },
  {
    id: "company-003",
    name: "Corvus Health",
    websiteUrl: "https://corvushealth.com",
    location: "Amsterdam, Netherlands",
    notes: "Healthcare SaaS. Hybrid, two days on-site per week near Amstel station.",
    createdAt: "2026-10-05T14:00:00.000Z",
    updatedAt: "2026-10-05T14:00:00.000Z",
  },
  {
    id: "company-004",
    name: "Fathom Labs",
    websiteUrl: "https://fathomlabs.ai",
    location: "London, UK",
    notes: "Applied through a LinkedIn post. Interview loop was two stages, quick turnaround.",
    createdAt: "2026-10-12T09:20:00.000Z",
    updatedAt: "2026-11-25T16:05:00.000Z",
  },
  {
    id: "company-005",
    name: "Cobalt Freight",
    websiteUrl: "https://cobaltfreight.com",
    location: "Rotterdam, Netherlands",
    notes: "Logistics platform. Older stack (React Native 0.72), asked about upgrade experience.",
    createdAt: "2026-10-21T13:45:00.000Z",
    updatedAt: "2026-11-08T09:10:00.000Z",
  },
  {
    id: "company-006",
    name: "Verdant Energy",
    websiteUrl: "https://verdant.energy",
    location: "Copenhagen, Denmark",
    notes: "Renewables dashboards. Third follow-up email sent 2026-11-26, still no reply.",
    createdAt: "2026-10-30T10:00:00.000Z",
    updatedAt: "2026-11-26T12:00:00.000Z",
  },
  {
    id: "company-007",
    name: "Kite & Anchor",
    websiteUrl: "https://kiteandanchor.co",
    location: "Dublin, Ireland",
    notes: "Consumer fintech, contract-to-hire role. Rates discussed at €650/day.",
    createdAt: "2026-11-08T15:30:00.000Z",
    updatedAt: "2026-11-29T11:20:00.000Z",
  },
  {
    id: "company-008",
    name: "Pillar & Post",
    location: "Remote (Worldwide)",
    notes: "Small design agency building a mobile companion app. Found via a community job board.",
    createdAt: "2026-11-18T08:00:00.000Z",
    updatedAt: "2026-11-18T08:00:00.000Z",
  },
];
