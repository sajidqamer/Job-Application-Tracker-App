/**
 * Mock repository barrel — Stage 5, roadmap Phase 5.2 (plan Group 4, D2).
 *
 * Exports singleton repository instances backed by module-level in-memory
 * state. Feature hooks import from here (mock) now, and from the same
 * named exports swapped to `neon/` implementations in Part B.
 */

import { resetApplicationState, resetCompanyState } from "./state";
import { resetApplicationRepository } from "./application.mock";
import { resetCompanyRepository } from "./company.mock";
import { resetProfileRepository } from "./profile.mock";

export { mockApplicationRepository } from "./application.mock";
export { mockCompanyRepository } from "./company.mock";
export { mockProfileRepository } from "./profile.mock";
export type { DeleteCompanyResult } from "@/repositories/interfaces";

/**
 * Dev-only: restore every mock repository to its fixture state. Used by
 * tests; not part of the repository surface consumers see.
 */
export function resetMockRepositories(): void {
  resetApplicationState();
  resetCompanyState();
  resetApplicationRepository();
  resetCompanyRepository();
  resetProfileRepository();
}
