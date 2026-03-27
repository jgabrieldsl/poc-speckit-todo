# Feature Specification: Architectural Refactor and Dark Theme

**Feature Branch**: `002-restructure-theme`  
**Created**: 2026-03-27  
**Status**: Draft  
**Input**: Re-organize the application to follow an enterprise Portal folder structure with deep modules/pages routing and implement a new isolated Dark Theme module.

## User Scenarios

### User Story 1 - Toggle Application Theme (Priority: P1)

As a user, I want to switch between a Light Theme and a Dark Theme so that I can use the application comfortably in low-light environments.

**Why this priority**: A dedicated dark theme significantly improves UX and accessibility.

**Independent Validation**: Can be fully validated manually by clicking a theme toggle button and verifying the application colors cleanly invert across all components.

**Acceptance Scenarios**:

1. **Given** I am browsing the application with the light theme, **When** I click the "Dark Mode" toggle, **Then** the interface colors change to dark backgrounds and light text smoothly.
2. **Given** I switch to Dark Mode, **When** I refresh the page, **Then** the application remembers my theme preference.

---

### User Story 2 - Consistent Enterprise Navigation (Priority: P1)

As a maintainer of the application, I need the codebase structured in the enterprise standard (`apps/portal/...`) so that all reusable components are strictly isolated, and MVVM logic exists uniquely at the page layer.

**Why this priority**: Technical debt reduction and standardization for scalable frontend architecture.

**Independent Validation**: Can be fully validated manually by navigating the repository tree and confirming components are reorganized and MVVM artifacts follow the exact `[name].view.tsx / [name].view-model.tsx / [name].d.ts` convention inside localized Deep Next.js groups.

**Acceptance Scenarios**:

1. **Given** a generic UI piece like a Search Input, **When** I examine the codebase, **Then** it is located in a common Components folder rather than loosely in `views`.
2. **Given** a specific full-page route like "Todo Dashboard", **When** I look at its definition, **Then** the logic, typing, and view are collocated sequentially matching the enterprise module topology.

## Requirements

### Functional Requirements

- **FR-001**: System MUST provide a visible button or toggle to switch the global application theme.
- **FR-002**: System MUST persist the selected theme preference (e.g., in LocalStorage) to keep it consistent across sessions.
- **FR-003**: System MUST logically separate the Theme management logic into its own dedicated module outside of the "Todo" domain.
- **FR-004**: System MUST have all its file architecture refactored to align with the Next.js enterprise deep-nested strategy, specifically mirroring the grouping structure: `[locale]/(main)/(modules)/(features)/[feature-name]/(pages)/([page-name])`.
- **FR-005**: System MUST reorganize sub-components (like `TodoItem`, `TodoFilter`, `TodoList`, `TodoSearch`) out of the page-level view and into a generalized nested structure where appropriate.

### Key Entities

- **ThemePreference**: Simple key-value setting tracking current UI scheme (e.g., `'light' | 'dark' | 'system'`).

## Success Criteria

### Measurable Outcomes

- **SC-001**: Clicking the theme toggle switches global CSS application styling in under 50ms without page reloads.
- **SC-002**: The previously existing Todo application maintains 100% of functional capabilities with zero regressions under the new folder architecture.
- **SC-003**: The project folder strictly conforms to the deep enterprise folder nesting specification requested.

## Assumptions

- **Deep Nesting Context**: The new `[locale]/(main)` structure will be mocked or fully established inside the Next.js `src/app/` layout routing system replacing the standard entry point.
- **Styling Method**: Standard Tailwind CSS dark mode (`class` strategy) will be primarily used to paint the dark theme.
