# Job Application Tracker — Technical Stack & Architecture

## 1. Technical Philosophy

The project follows a UI-first development strategy with a clean separation between presentation, application logic, and data access.

The application must be fully implemented and tested with mock data before real backend integration begins.

The architecture must allow mock repositories to be replaced by Neon-backed repositories without rewriting screens or UI components.

### Core Engineering Principles

1. UI components must not depend directly on backend implementations.
2. All application data must have explicit TypeScript types.
3. Mock data must be isolated from production data access.
4. Shared components must be reused across screens.
5. Business logic must remain outside presentation components.
6. Backend credentials must never be exposed to the mobile application.
7. Authentication and authorization must be enforced server-side.
8. Neon services must be introduced only when required by the roadmap.
9. Avoid unnecessary dependencies and premature abstractions.
10. Preserve the completed UI when transitioning from mock data to real data.

## 2. Technology Stack

### 2.1 Mobile Application

| Technology                 | Purpose                                            |
| -------------------------- | -------------------------------------------------- |
| React Native               | Cross-platform mobile application                  |
| Expo                       | Development and native build tooling               |
| TypeScript                 | Type safety                                        |
| Expo Router                | File-based navigation                              |
| React Native StyleSheet    | Component styling                                  |
| React Hook Form            | Form state management                              |
| Zod                        | Validation and schemas                             |
| TanStack Query             | Server-state management                            |
| Zustand                    | Shared client state when necessary                 |
| Lucide React Native        | Icons                                              |
| date-fns                   | Date formatting and manipulation                   |
| React Native SVG           | Vector graphics and chart support                  |
| React Native Gifted Charts | Dashboard charts                                   |
| Expo SecureStore           | Secure client-side session storage where supported |
| Expo Notifications         | Push notifications in a later phase                |

Use Expo-compatible package versions and install native dependencies through `npx expo install` where appropriate.

### 2.2 Backend Platform

Neon is the selected backend platform.

| Neon Service                      | Responsibility                               |
| --------------------------------- | -------------------------------------------- |
| Neon Postgres / Lakebase Postgres | Primary relational database                  |
| Neon Managed Better Auth          | Authentication and session management        |
| Neon Functions                    | Server-side APIs and business logic          |
| Neon AI Gateway                   | Server-side AI model access                  |
| Neon Realtime                     | Live SQL query subscriptions                 |
| Neon Object Storage               | File and image storage                       |
| Neon MCP                          | Development-time access for AI coding agents |

The application will adopt these services incrementally.

Neon MCP is a development tool. It is not an API that the released mobile application connects to.

### 2.3 Database and Data Access

| Technology           | Responsibility                        |
| -------------------- | ------------------------------------- |
| PostgreSQL           | Relational database                   |
| Drizzle ORM          | Type-safe database schema and queries |
| Drizzle Kit          | Schema migrations                     |
| Zod                  | Request validation                    |
| Neon database driver | Database connectivity                 |

The final database driver and ORM configuration must be compatible with the Neon Functions runtime.

Do not introduce a separate backend server unless a concrete requirement cannot be handled appropriately by Neon Functions.

### 2.4 Development and Quality Tools

| Tool                         | Responsibility                          |
| ---------------------------- | --------------------------------------- |
| Git                          | Version control                         |
| GitHub                       | Source code hosting                     |
| ESLint                       | Code quality                            |
| Prettier                     | Formatting                              |
| TypeScript                   | Static checking                         |
| Jest                         | Unit testing                            |
| React Native Testing Library | Component testing                       |
| EAS Build                    | Mobile application builds               |
| EAS Submit                   | Store submission                        |
| Neon MCP                     | Database/backend development assistance |

## 3. Application Architecture

Use a feature-oriented architecture with clear boundaries.

### Mobile Application

```text
app/
  (auth)/
  (tabs)/
  applications/
  companies/

src/
  components/
    ui/
    layout/

  features/
    auth/
    dashboard/
    applications/
    companies/
    profile/

  repositories/
    interfaces/
    mock/
    neon/

  lib/
    api/
    auth/
    query/
    mock/

  domain/
    application/
    company/
    dashboard/

  hooks/
  theme/
  types/

assets/
```

The `neon/` repository implementations should be introduced during backend integration. They do not need to exist during the initial UI phase.

### Backend

The following is the logical backend organization. Adapt it to the deployment structure required by Neon Functions.

```text
backend/
  functions/
    auth/
    applications/
    companies/
    dashboard/
    profile/

  db/
    schema/
    migrations/

  lib/
    auth/
    validation/
    storage/
    ai/
    realtime/

  types/
```

## 4. UI and Data Separation

This is one of the most important architectural decisions.

The mobile UI must not directly import mock-data arrays or make assumptions about where data is stored.

Use repository interfaces.

Example:

```typescript
export interface ApplicationRepository {
  getAll(): Promise<Application[]>;

  getById(id: string): Promise<Application | null>;

  create(input: CreateApplicationInput): Promise<Application>;

  update(id: string, input: UpdateApplicationInput): Promise<Application>;

  delete(id: string): Promise<void>;
}
```

Create a mock implementation first.

```text
repositories/
  interfaces/
    application.repository.ts

  mock/
    application.mock.ts
```

Later, introduce:

```text
repositories/
  neon/
    application.neon.ts
```

Both implementations must satisfy the same repository interface.

The UI must not need to know which implementation is being used.

### Development Data Flow

During UI development:

```text
Screen
  |
  v
Feature Hook
  |
  v
Repository Interface
  |
  v
Mock Repository
  |
  v
Mock Data
```

After backend integration:

```text
Screen
  |
  v
Feature Hook
  |
  v
Repository Interface
  |
  v
Neon Repository
  |
  v
Neon Functions API
  |
  v
Neon Postgres
```

TanStack Query should manage asynchronous data and cache behavior.

Zustand should only manage genuinely shared client-side state. Do not duplicate server data inside Zustand.

## 5. Mock Data Architecture

Mock data is the source of truth during the initial UI implementation.

Create realistic, reusable mock datasets.

```text
src/
  lib/
    mock/
      data/
        applications.ts
        companies.ts
        profiles.ts
        timeline.ts

      repositories/
        application.mock.ts
        company.mock.ts
        profile.mock.ts
```

### Mock Data Requirements

- Multiple applications with different statuses.
- Multiple companies.
- Applications associated with companies.
- Different employment types.
- Different work arrangements.
- Realistic application dates.
- Multiple timeline events.
- Realistic notes.
- Profile information.
- Different dashboard activity values.

### Mock Data Behavior

The UI must support:

- Creating applications.
- Editing applications.
- Deleting applications.
- Changing application statuses.
- Adding timeline events.
- Searching applications.
- Filtering applications.
- Sorting applications.
- Creating companies.
- Editing profile information.
- Updating preferences.

For the prototype, mock repositories may use in-memory state and optional development-only local persistence.

Do not use mock data directly inside screen components.

Clearly separate demo data from production records.

## 6. Core Domain Models

Define shared TypeScript domain models.

### Application

```typescript
type ApplicationStatus = "applied" | "interview" | "offer" | "rejected";

type WorkType = "remote" | "hybrid" | "onsite";

type EmploymentType = "full_time" | "part_time" | "contract" | "internship";

interface Application {
  id: string;
  companyId: string;
  jobTitle: string;
  location?: string;
  workType: WorkType;
  employmentType: EmploymentType;
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency?: string;
  jobUrl?: string;
  appliedAt: string;
  status: ApplicationStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
```

### Company

```typescript
interface Company {
  id: string;
  name: string;
  websiteUrl?: string;
  location?: string;
  logoUrl?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
```

### Application Event

```typescript
interface ApplicationEvent {
  id: string;
  applicationId: string;
  eventType: string;
  title: string;
  description?: string;
  occurredAt: string;
  createdAt: string;
}
```

### User Profile

```typescript
interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  avatarUrl?: string;
  theme: "light" | "dark" | "system";
  dateFormat: string;
}
```

These are application-domain types, not necessarily the exact database schema.

The database may use separate authentication IDs, ownership fields, normalized relations, and storage keys.

## 7. Database Architecture

Introduce the database only after the UI milestone is complete.

### Initial Tables

#### profiles

- id
- full_name
- avatar_key
- theme
- date_format
- notification_preferences
- created_at
- updated_at

#### companies

- id
- user_id
- name
- website_url
- location
- logo_key
- notes
- created_at
- updated_at

#### applications

- id
- user_id
- company_id
- job_title
- location
- work_type
- employment_type
- salary_min
- salary_max
- salary_currency
- job_url
- applied_at
- status
- notes
- created_at
- updated_at

#### application_events

- id
- user_id
- application_id
- event_type
- title
- description
- occurred_at
- created_at

### Database Rules

- Use UUIDs for application, company, and event identifiers.
- Use one consistent user ID type matching Better Auth.
- Use foreign keys.
- Add indexes for commonly queried columns.
- Enforce valid status values.
- Enforce application ownership.
- Prevent cross-user company references.
- Store timestamps consistently.
- Use database transactions for related operations.

A status update and its corresponding timeline event must be committed atomically.

Do not duplicate derived dashboard counts in database columns without a demonstrated performance requirement.

## 8. Authentication Architecture

Authentication will be implemented after UI completion.

Selected solution: Neon Managed Better Auth.

Authentication requirements:

- Email and password registration.
- Email and password sign-in.
- Sign-out.
- Password recovery.
- Session persistence.
- Session expiration handling.
- Google sign-in.
- Apple sign-in.

The exact native Expo integration must be verified against the current Better Auth and Neon Managed Better Auth documentation before implementation.

Important considerations:

- Deep linking.
- Native session persistence.
- Cookie/session transport.
- Token refresh behavior.
- Secure storage.
- Protected navigation.
- Server-side identity verification.

Do not assume browser authentication behavior automatically works in a native application.

All protected backend requests must derive the user identity from a verified authentication session.

## 9. Neon Functions Architecture

Neon Functions will provide the trusted server-side API layer.

Responsibilities:

- Verify authentication.
- Validate requests.
- Enforce ownership.
- Execute business logic.
- Access Postgres.
- Manage object-storage operations.
- Call AI Gateway when needed.
- Coordinate realtime-related operations when needed.

Example API groups:

```text
/auth
/applications
/companies
/dashboard
/profile
/storage
/ai
```

These are logical API groups, not mandatory endpoint names.

Do not expose privileged database credentials to the mobile application.

Use server-side environment configuration for secrets.

Verify the runtime, database-driver compatibility, supported deployment configuration, and request limits before choosing the final implementation details.

## 10. Neon MCP Workflow

Neon MCP will be connected to the AI coding environment when backend development begins.

### Intended Uses

- Inspect Neon projects.
- Inspect database branches.
- Explore schemas and tables.
- Run approved SQL queries.
- Create and manage development resources.
- Assist with migrations.
- Configure and inspect supported backend services.
- Troubleshoot database/backend issues.

### MCP Rules

1. Connect MCP to the intended Neon account and project.
2. Use a development branch.
3. Prefer read-only access during initial inspection.
4. Review SQL before execution.
5. Review migrations before applying them.
6. Do not run destructive operations without explicit review.
7. Never expose Neon credentials in source code.
8. Never make the mobile app depend on MCP.
9. Do not assume every service operation is supported by every MCP version.
10. Verify the current Neon MCP tool capabilities before relying on a specific operation.

MCP is a development-time interface for the coding agent, not a production API layer.

## 11. Neon Advanced Services

These services should be introduced only when their features are scheduled.

### 11.1 Neon Object Storage

Potential uses:

- Profile avatars.
- Resume attachments.
- Other application-related documents.

Requirements:

- Private storage by default.
- User-scoped file access.
- Validated file types.
- File-size restrictions.
- Authorized upload and download.
- Secure object references.
- Cleanup when files are deleted.

Store file metadata and storage keys in Postgres, not binary file contents.

### 11.2 Neon Realtime

Potential uses:

- Synchronizing application updates across devices.
- Live updates to application lists.
- Keeping dashboard information current.

Realtime is optional for the MVP.

Start with TanStack Query and normal API mutations/refetching.

Introduce Neon Realtime only after confirming that the current product capabilities and React Native integration meet the requirements.

### 11.3 Neon AI Gateway

AI is not part of the initial MVP.

Potential future features:

- AI-generated interview preparation.
- Application note summarization.
- Job description analysis.
- AI career guidance.
- Resume feedback.

All model calls must happen server-side through Neon Functions.

Never expose AI Gateway credentials in the mobile application.

Implement usage limits, validation, error handling, and user consent before introducing AI features.

## 12. Security Requirements

- Never expose database connection strings to the mobile app.
- Never expose AI Gateway or storage credentials.
- Authenticate every protected backend request.
- Derive user ownership from verified identity.
- Validate all incoming requests.
- Use parameterized database queries.
- Enforce ownership on every read and write.
- Use secure session storage.
- Protect uploaded files.
- Avoid logging personal notes, passwords, and access tokens.
- Test cross-user access.
- Use least-privilege database roles.
- Review destructive database operations.

## 13. Testing Strategy

### UI Testing

- Screen rendering.
- Navigation.
- Form validation.
- Search and filtering.
- Sorting.
- Status updates.
- Modal interactions.
- Empty states.
- Responsive layouts.

### Domain Testing

- Application status transitions.
- Dashboard calculations.
- Timeline ordering.
- Application filtering.
- Company/application relationships.

### Backend Testing

- Authentication.
- Authorization.
- Database constraints.
- CRUD operations.
- Transaction consistency.
- File access.
- API validation.

### Release Testing

- iOS builds.
- Android builds.
- Session restoration.
- Network failures.
- Cross-user security.
- Data consistency.

## 14. Architectural Decision Rules

- Do not introduce backend integration during UI development.
- Do not rewrite completed screens during backend integration.
- Do not introduce AI before a validated use case exists.
- Do not introduce realtime merely for architectural completeness.
- Do not upload files before storage requirements are defined.
- Do not create unnecessary backend services.
- Prefer Neon-native capabilities where they satisfy the requirement.
- Keep the architecture modular without overengineering.

The goal is a maintainable application that can evolve from a mock-data prototype into a production application without unnecessary rewrites.
