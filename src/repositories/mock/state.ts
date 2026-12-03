/**
 * Shared mock-repository state helpers — Stage 5, roadmap Phase 5.2.
 *
 * Monotonic id counters and the reset hook that lets `index.ts` restore
 * every repository to fixture state (dev/test only — D2).
 */

let applicationIdCounter = 0;
let eventIdCounter = 0;
let companyIdCounter = 0;

export function nextApplicationId(): string {
  applicationIdCounter += 1;
  return `app-new-${applicationIdCounter}`;
}

export function nextEventId(): string {
  eventIdCounter += 1;
  return `event-new-${eventIdCounter}`;
}

export function nextCompanyId(): string {
  companyIdCounter += 1;
  return `company-new-${companyIdCounter}`;
}

export function resetApplicationState(): void {
  applicationIdCounter = 0;
  eventIdCounter = 0;
}

export function resetCompanyState(): void {
  companyIdCounter = 0;
}
