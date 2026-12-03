/**
 * Timeline event fixtures — Stage 5, roadmap Phase 5.2 (plan Group 2).
 *
 * Events for the applications whose histories demand them: every
 * non-"applied" status has a transition history that lands on the
 * application's current status, plus interview rounds and
 * submitted/reviewed events. Events reference existing application ids
 * and have distinct `occurredAt` orderings per application. Historical
 * events are never deleted (mission.md §8.6).
 */

import type { ApplicationEvent } from "@/types";

export const mockTimelineEvents: ApplicationEvent[] = [
  // ── app-001 (Lumen Systems) — applied → interview ──
  {
    id: "event-001",
    applicationId: "app-001",
    eventType: "submitted",
    title: "Application submitted",
    description: "Applied via the company careers page.",
    occurredAt: "2026-10-06T09:30:00.000Z",
    createdAt: "2026-10-06T09:30:00.000Z",
  },
  {
    id: "event-002",
    applicationId: "app-001",
    eventType: "reviewed",
    title: "Application reviewed",
    description: "Recruiter confirmed the CV passed the initial screen.",
    occurredAt: "2026-10-20T10:00:00.000Z",
    createdAt: "2026-10-20T10:00:00.000Z",
  },
  {
    id: "event-003",
    applicationId: "app-001",
    eventType: "interview",
    title: "First interview — technical screen",
    description: "45 minutes with a platform engineer; RN architecture and navigation questions.",
    occurredAt: "2026-11-05T15:00:00.000Z",
    createdAt: "2026-11-05T17:00:00.000Z",
  },
  {
    id: "event-004",
    applicationId: "app-001",
    eventType: "interview",
    title: "Second interview — system design",
    description: "Design-system theming exercise with two senior engineers.",
    occurredAt: "2026-11-24T14:00:00.000Z",
    createdAt: "2026-11-24T14:20:00.000Z",
  },

  // ── app-002 (Northwind Analytics) — applied → rejected ──
  {
    id: "event-005",
    applicationId: "app-002",
    eventType: "submitted",
    title: "Application submitted",
    description: "Careers-page application with a portfolio link.",
    occurredAt: "2026-10-14T10:05:00.000Z",
    createdAt: "2026-10-14T10:05:00.000Z",
  },
  {
    id: "event-006",
    applicationId: "app-002",
    eventType: "interview",
    title: "Take-home assignment received",
    description: "Build a small charting screen; 5-day window.",
    occurredAt: "2026-10-24T09:00:00.000Z",
    createdAt: "2026-10-24T09:00:00.000Z",
  },
  {
    id: "event-007",
    applicationId: "app-002",
    eventType: "rejected",
    title: "Application rejected",
    description:
      "Went with a candidate more senior in data visualisation; encouraging feedback overall.",
    occurredAt: "2026-11-04T09:00:00.000Z",
    createdAt: "2026-11-04T09:00:00.000Z",
  },

  // ── app-004 (Fathom Labs) — applied → interview → offer ──
  {
    id: "event-008",
    applicationId: "app-004",
    eventType: "submitted",
    title: "Application submitted",
    description: "Applied via a LinkedIn post the hiring manager shared.",
    occurredAt: "2026-10-22T08:50:00.000Z",
    createdAt: "2026-10-22T08:50:00.000Z",
  },
  {
    id: "event-009",
    applicationId: "app-004",
    eventType: "interview",
    title: "First interview — hiring manager",
    description: "30-minute call about the app roadmap and team setup.",
    occurredAt: "2026-10-30T12:00:00.000Z",
    createdAt: "2026-10-30T12:00:00.000Z",
  },
  {
    id: "event-010",
    applicationId: "app-004",
    eventType: "interview",
    title: "Second interview — coding round",
    description: "Live coding: offline-first sync layer sketch.",
    occurredAt: "2026-11-12T14:30:00.000Z",
    createdAt: "2026-11-12T18:00:00.000Z",
  },
  {
    id: "event-011",
    applicationId: "app-004",
    eventType: "offer",
    title: "Offer received",
    description: "£68k base + equity. Response deadline 2026-12-09.",
    occurredAt: "2026-11-25T16:10:00.000Z",
    createdAt: "2026-11-25T16:10:00.000Z",
  },

  // ── app-005 (Cobalt Freight) — applied → rejected ──
  {
    id: "event-012",
    applicationId: "app-005",
    eventType: "submitted",
    title: "Application submitted",
    description: "Applied via an aggregator listing.",
    occurredAt: "2026-10-28T13:15:00.000Z",
    createdAt: "2026-10-28T13:15:00.000Z",
  },
  {
    id: "event-013",
    applicationId: "app-005",
    eventType: "interview",
    title: "Screening call",
    description: "Initial recruiter screen; discussed the RN 0.72 upgrade path.",
    occurredAt: "2026-11-04T11:00:00.000Z",
    createdAt: "2026-11-04T11:00:00.000Z",
  },
  {
    id: "event-014",
    applicationId: "app-005",
    eventType: "rejected",
    title: "Application rejected",
    description: "They prioritised Kotlin multiplatform experience.",
    occurredAt: "2026-11-10T10:30:00.000Z",
    createdAt: "2026-11-10T10:30:00.000Z",
  },

  // ── app-007 (Kite & Anchor) — applied → interview ──
  {
    id: "event-015",
    applicationId: "app-007",
    eventType: "submitted",
    title: "Application submitted",
    description: "Contract role; rates quoted up front in the application.",
    occurredAt: "2026-11-12T15:20:00.000Z",
    createdAt: "2026-11-12T15:20:00.000Z",
  },
  {
    id: "event-016",
    applicationId: "app-007",
    eventType: "reviewed",
    title: "Application reviewed",
    description: "Founder replied personally asking for a call.",
    occurredAt: "2026-11-24T10:00:00.000Z",
    createdAt: "2026-11-24T10:00:00.000Z",
  },
  {
    id: "event-017",
    applicationId: "app-007",
    eventType: "interview",
    title: "Recruiter call",
    description: "Scope of the first contract phase agreed informally.",
    occurredAt: "2026-11-30T09:30:00.000Z",
    createdAt: "2026-11-30T09:45:00.000Z",
  },
  {
    id: "event-018",
    applicationId: "app-007",
    eventType: "interview",
    title: "Technical screen scheduled",
    description: "Scheduled for 2026-12-05 — pairing exercise on a payments flow.",
    occurredAt: "2026-12-05T10:00:00.000Z",
    createdAt: "2026-11-30T09:45:00.000Z",
  },

  // ── app-009 (Lumen Systems internship) — applied → rejected ──
  {
    id: "event-019",
    applicationId: "app-009",
    eventType: "submitted",
    title: "Application submitted",
    description: "Internship track application.",
    occurredAt: "2026-11-21T10:00:00.000Z",
    createdAt: "2026-11-21T10:00:00.000Z",
  },
  {
    id: "event-020",
    applicationId: "app-009",
    eventType: "rejected",
    title: "Application rejected",
    description: "Suggested re-applying to the senior pipeline instead.",
    occurredAt: "2026-11-28T17:00:00.000Z",
    createdAt: "2026-11-28T17:00:00.000Z",
  },

  // ── app-010 (Northwind senior track) — applied → interview ──
  {
    id: "event-021",
    applicationId: "app-010",
    eventType: "submitted",
    title: "Application submitted",
    description: "Second application to Northwind, senior track.",
    occurredAt: "2026-11-26T09:35:00.000Z",
    createdAt: "2026-11-26T09:35:00.000Z",
  },
  {
    id: "event-022",
    applicationId: "app-010",
    eventType: "interview",
    title: "Recruiter call",
    description: "Went well — team fit questions and compensation band confirmed.",
    occurredAt: "2026-12-02T15:30:00.000Z",
    createdAt: "2026-12-02T16:00:00.000Z",
  },
];
