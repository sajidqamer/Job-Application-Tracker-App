# Naming Conventions (established in Stage 0 — Phase 0.2)

Applies to all new files. Referenced by `plan.md` Group 2 and decision D7 in `requirements.md`.

## Files

| What                            | Convention                               | Example                                                  |
| ------------------------------- | ---------------------------------------- | -------------------------------------------------------- |
| Source files                    | `kebab-case`                             | `application-card.tsx`, `use-camera.ts`, `date-utils.ts` |
| Expo Router route files         | reserved names only                      | `_layout.tsx`, `index.tsx`, `[id].tsx`                   |
| Repository interfaces           | `<domain>.repository.ts`                 | `application.repository.ts`                              |
| Mock repository implementations | `<domain>.mock.ts`                       | `application.mock.ts`                                    |
| Mock fixture data               | `<domain>.ts` under `src/lib/mock/data/` | `applications.ts`                                        |
| Theme tokens                    | `kebab-case` under `src/theme/`          | `colors.ts`, `spacing.ts`, `typography.ts`               |

## Exports and identifiers

| What                             | Convention                | Example                                                     |
| -------------------------------- | ------------------------- | ----------------------------------------------------------- |
| Components, types, interfaces    | `PascalCase`              | `ApplicationCard`, `ApplicationStatus`                      |
| Hook functions                   | `useCamelCase`            | `useApplications`                                           |
| Other functions, variables       | `camelCase`               | `formatDate`, `buildTimeline`                               |
| Constants (module scope)         | `SCREAMING_SNAKE_CASE`    | `API_BASE_URL`                                              |
| Enumerated unions                | lowercase string literals | `"applied"`, `"interview"`, `"offer"`, `"rejected"`         |
| Repository interface contracts   | `<Domain>Repository`      | `ApplicationRepository`                                     |
| Types from roadmap domain models | match tech-stack.md §6    | `Application`, `Company`, `ApplicationEvent`, `UserProfile` |

## Directories

- Feature folders under `src/features/` use the domain name in singular-free form: `auth`, `dashboard`, `applications`, `companies`, `profile` (matches tech-stack.md §3).
- Route groups in `src/app/` use parentheses per Expo Router: `(auth)`, `(tabs)`.
- No `index.ts` barrels except where explicitly listed in the roadmap plan (`src/components/ui/index.ts`); import from the specific file instead.

## TypeScript rules (project-wide, from CLAUDE.md)

- Strict mode on; no `any` — use `unknown` or proper types.
- Prefer `interface` for object contracts, `type` for unions/aliases.
- Unused parameters must not be silenced with `_` prefixes except where the signature requires the argument (`_index`).
