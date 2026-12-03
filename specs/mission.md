# Job Application Tracker — Product Mission

## 1. Product Overview

**Product:** Job Application Tracker  
**Platform:** iOS and Android  
**Product Category:** Personal Productivity  
**Development Approach:** UI-first, mock-data-driven development  
**Backend:** Neon  
**Authentication:** Better Auth

The Job Application Tracker is a personal productivity application that helps job seekers organize, manage, and track their job applications throughout the recruitment process.

The application provides a centralized place to manage applications, companies, interview milestones, notes, and job-search activity.

The initial product experience will follow the supplied mobile UI reference.

## 2. Mission

Make job searching more organized, measurable, and manageable by giving users a simple and reliable way to track every opportunity.

Users should be able to understand their job-search progress, manage application statuses, remember important interview milestones, and maintain organized information about potential employers.

## 3. Target Audience

### Primary Users

- Students and fresh graduates.
- Entry-level job seekers.
- Software developers and technology professionals.
- Professionals looking for new career opportunities.
- People managing multiple job applications simultaneously.
- Career changers.

### User Problems

Users commonly experience the following problems:

- Forgetting which companies they applied to.
- Losing track of application dates.
- Forgetting interview schedules and follow-ups.
- Managing job information across spreadsheets, emails, and notes.
- Having no clear overview of their application progress.
- Struggling to organize company information and application history.

The application should solve these problems without introducing unnecessary complexity.

## 4. Core Product Experience

The application should provide four primary navigation destinations:

1. Home
2. Applications
3. Companies
4. Profile

### 4.1 Home Dashboard

The dashboard provides an overview of the user's job-search activity.

Features:

- Personalized greeting.
- Profile avatar.
- Total applications.
- Applied applications.
- Interview count.
- Offer count.
- Application activity chart.
- Seven-day and thirty-day activity filters.
- Recent applications.
- Quick access to add an application.

Dashboard metrics must be derived from application records rather than hardcoded values.

### 4.2 Applications

The applications section is the central workspace for managing job opportunities.

Features:

- Application listing.
- Search by job title or company.
- Filter by application status.
- Sorting by application date.
- Application cards.
- Add application.
- Edit application.
- Delete application.
- Application details.
- Status updates.

Initial application statuses:

- Applied
- Interview
- Offer
- Rejected

### 4.3 Add/Edit Application

Application information should include:

- Job title.
- Company.
- Job location.
- Work type.
- Employment type.
- Job posting URL.
- Application date.
- Salary range (optional).
- Application status.
- Personal notes.

Work types:

- Remote
- Hybrid
- On-site

Employment types:

- Full-time
- Part-time
- Contract
- Internship

### 4.4 Application Details

The detail screen should display:

- Company logo.
- Job title.
- Company name.
- Location.
- Salary information.
- Work arrangement.
- Employment type.
- Application date.
- Current status.
- Application timeline.
- Personal notes.
- External job posting link.

### 4.5 Application Timeline

The timeline maintains a chronological history of important events.

Examples:

- Application submitted.
- Resume reviewed.
- Interview scheduled.
- Technical interview.
- Final interview.
- Offer received.
- Application rejected.

Changing an application's status must create an appropriate timeline event.

Historical events must not disappear when the current status changes.

### 4.6 Companies

The companies section helps users organize employers associated with their job applications.

Features:

- Company listing.
- Company search.
- Company logo.
- Company name.
- Number of applications.
- Last application date.
- Add company.
- Edit company.
- Company details.
- Related applications.
- Company website.

### 4.7 Profile and Settings

Features:

- Profile information.
- Profile avatar.
- Edit profile.
- Change password.
- Notification preferences.
- Theme preferences.
- Default application status.
- Date format.
- Export application data.
- Delete account.

## 5. Product Design Direction

The supplied UI reference is the primary visual direction.

### Visual Identity

- Clean and minimal interface.
- Light lavender-tinted background.
- White content surfaces.
- Purple/violet primary accent.
- Rounded cards and input fields.
- Subtle shadows.
- Clear typography hierarchy.
- Consistent iconography.
- Semantic application status colors.

### Design Principles

1. Consistency across every screen.
2. Reusable UI components.
3. Minimal cognitive load.
4. Clear navigation.
5. Responsive layouts.
6. Accessible touch targets and labels.
7. Predictable interactions.
8. Consistent feedback for user actions.

Do not design every screen independently. Every screen must use the same design system.

## 6. Development Strategy

Development must follow a UI-first approach.

### Part 1: Complete UI Implementation

All screens must be implemented before backend integration.

During this stage:

- Use realistic mock data.
- Implement navigation.
- Implement forms and validation.
- Implement search and filtering.
- Implement sorting.
- Implement local state updates.
- Simulate authentication screens.
- Implement dashboard calculations.
- Simulate application creation and updates.
- Implement empty, loading, and error states.

No Neon database connection or real authentication is required during this stage.

### Part 2: Backend Integration

After the UI is complete and reviewed:

- Connect Neon MCP to the development environment.
- Configure the Neon project.
- Implement Better Auth.
- Create database schemas and migrations.
- Implement Neon Functions.
- Replace mock repositories with real repositories.
- Integrate object storage, realtime, and AI Gateway when required.

The UI should not need to be rewritten when backend services are introduced.

## 7. MVP Scope

### Included

- Authentication UI.
- Dashboard.
- Application management.
- Company management.
- Application timeline.
- Profile management.
- Settings.
- Search and filtering.
- Sorting.
- Application statistics.
- Data export interface.

### Deferred

- AI career assistant.
- AI interview preparation.
- Resume parsing.
- Job-board integration.
- Automatic job applications.
- Advanced analytics.
- Calendar integrations.
- Subscription functionality.
- Social features.
- Recruiter accounts.

Do not introduce advanced features before the core job-tracking experience is complete.

## 8. Important Product Rules

1. Never use hardcoded production metrics.
2. Dashboard values must reflect application records.
3. Every application must belong to an authenticated user.
4. Every application must be associated with a company.
5. Status changes must be represented in the timeline.
6. Historical timeline records must be preserved.
7. Forms must validate user input.
8. Destructive actions require confirmation.
9. Empty states must be designed intentionally.
10. UI components must be reusable.
11. Mock data must remain separate from UI components.
12. Backend integration must not require rewriting completed screens.

## 9. Definition of a Successful MVP

A successful MVP allows a user to:

- Create and access an account.
- Add and manage companies.
- Create job applications.
- Edit and delete applications.
- Search and filter applications.
- Change application statuses.
- Review application timelines.
- Monitor job-search statistics.
- Manage profile information and preferences.
- Access their information securely across sessions.

The first milestone is a complete, interactive UI prototype using mock data.

The final milestone is a fully functional application backed by Neon.
